using System.Globalization;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.RegularExpressions;
using System.Text.Json;
using System.Text.Json.Serialization;
using MediaBrowser.Controller.Collections;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Entities.Movies;
using MediaBrowser.Controller.Entities.TV;
using MediaBrowser.Controller.Library;
using MediaBrowser.Model.Entities;
#if !__EMBY__
using Jellyfin.Data.Enums;
using Jellyfin.Database.Implementations.Entities;
#else
using MediaBrowser.Controller.Entities;
#endif

namespace Jellyfin.Plugin.MetaTube.SmartCollections;

public static class SmartCollectionEngine
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    private static readonly SemaphoreSlim SyncGate = new(1, 1);
    private static readonly object ScheduleLock = new();
    private static readonly Dictionary<string, string> ItemSignatures = new(StringComparer.Ordinal);
    private static readonly Dictionary<string, DateTimeOffset> PendingDueUtc = new(StringComparer.Ordinal);
    private static readonly Dictionary<string, DateTimeOffset> IntervalNextDueUtc = new(StringComparer.Ordinal);
    private static readonly Dictionary<string, string> CronLastMinuteKey = new(StringComparer.Ordinal);
    private static readonly HashSet<string> CronInvalidLogged = new(StringComparer.Ordinal);

    private static ILibraryManager _libraryManager;
    private static ICollectionManager _collectionManager;
    private static IUserManager _userManager;
    private static IUserDataManager _userDataManager;
    private static string _dataPath;
    private static Action<string> _log;
    private static Timer _scheduleTimer;
    private static int _schedulerBusy;
    private static int _writingState;
    private static int _syncDepth;
    private static long _libraryEventSuppressUntilTicks;
    private static DateTimeOffset _lastMetadataRealtimeQueueUtc = DateTimeOffset.MinValue;

    public static void Initialize(ILibraryManager libraryManager, ICollectionManager collectionManager,
        IUserManager userManager, IUserDataManager userDataManager, string dataPath, Action<string> log)
    {
        _libraryManager = libraryManager;
        _collectionManager = collectionManager;
        _userManager = userManager;
        _userDataManager = userDataManager;
        _dataPath = dataPath;
        _log = log;

        try
        {
            var current = Parse(Plugin.Instance?.Configuration?.SmartCollections);
            var now = DateTimeOffset.UtcNow;
            lock (ScheduleLock)
            {
                ItemSignatures.Clear();
                foreach (var item in current.Items ?? new List<SmartCollectionDefinition>())
                {
                    if (string.IsNullOrWhiteSpace(item.Id))
                    {
                        continue;
                    }
                    ItemSignatures[item.Id] = ComputeItemSignature(item);
                    if (NormalizeSyncMode(item.SyncMode) == "interval")
                    {
                        IntervalNextDueUtc[item.Id] = now.AddMinutes(NormalizeInterval(item.SyncIntervalMinutes));
                    }
                }
            }
        }
        catch
        {
        }

        lock (ScheduleLock)
        {
            if (_scheduleTimer == null)
            {
                _scheduleTimer = new Timer(_ => SchedulerTick(), null,
                    TimeSpan.FromSeconds(10), TimeSpan.FromSeconds(10));
            }
        }
    }

    public static SmartCollectionsState Parse(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return new SmartCollectionsState();
        }

        try
        {
            return JsonSerializer.Deserialize<SmartCollectionsState>(json, JsonOptions) ?? new SmartCollectionsState();
        }
        catch (Exception exception)
        {
            Log("解析智能收藏配置失败: " + exception.Message);
            return new SmartCollectionsState();
        }
    }

    public static string Serialize(SmartCollectionsState state)
    {
        return JsonSerializer.Serialize(state, JsonOptions);
    }

    public static bool IsManagedCollectionId(string collectionId)
    {
        var raw = (collectionId ?? string.Empty).Trim();
        if (raw.Length == 0)
        {
            return false;
        }
        var state = Parse(Plugin.Instance?.Configuration?.SmartCollections);
        return (state.Items ?? new List<SmartCollectionDefinition>()).Any(item =>
            item != null &&
            string.Equals((item.CollectionId ?? string.Empty).Trim(), raw, StringComparison.OrdinalIgnoreCase));
    }

    private static string ComputeItemSignature(SmartCollectionDefinition item)
    {
        var sb = new StringBuilder();
        sb.Append(item.Id ?? string.Empty).Append('|')
            .Append(item.Name ?? string.Empty).Append('|')
            .Append(item.Enabled ? '1' : '0').Append('|');
        AppendCanonicalRules(sb, item.Rules);
        sb.Append('|').Append(item.HasLimit ? '1' : '0').Append('|')
            .Append(item.MaxItems).Append('|')
            .Append(item.OrderBy ?? string.Empty).Append('|')
            .Append(item.ShufflePeriod ?? string.Empty).Append('|')
            .Append(item.UserId ?? string.Empty).Append('|')
            .Append(NormalizeSyncMode(item.SyncMode)).Append('|')
            .Append(NormalizeInterval(item.SyncIntervalMinutes)).Append('|')
            .Append(NormalizeCron(item.SyncCron)).Append('|')
            .Append(item.SyncRequestId ?? string.Empty);
        return sb.ToString();
    }

    // 与前端 metaTubeSmartNormalizeNode 的默认补全规则对齐，避免 null/空串、空 children 造成重启后首存误判全部变更。
    private static void AppendCanonicalRules(StringBuilder sb, SmartRuleNode node)
    {
        if (node == null)
        {
            sb.Append("L(movieName,contains,,)");
            return;
        }

        if (!string.IsNullOrEmpty(node.Match) || node.Children != null)
        {
            sb.Append("G(").Append(node.Match == "any" ? "any" : "all").Append(':');
            foreach (var child in node.Children ?? new List<SmartRuleNode>())
            {
                AppendCanonicalRules(sb, child);
                sb.Append(',');
            }
            sb.Append(')');
            return;
        }

        sb.Append("L(").Append(string.IsNullOrEmpty(node.Field) ? "movieName" : node.Field)
            .Append(',').Append(string.IsNullOrEmpty(node.Op) ? "contains" : node.Op)
            .Append(',').Append(node.Value ?? string.Empty)
            .Append(',').Append(node.Value2 ?? string.Empty).Append(')');
    }

    private static string NormalizeSyncMode(string mode)
    {
        var value = (mode ?? string.Empty).Trim().ToLowerInvariant();
        return value == "interval" || value == "cron" ? value : "realtime";
    }

    private static int NormalizeInterval(int minutes)
    {
        return Math.Clamp(minutes <= 0 ? 60 : minutes, 1, 525600);
    }

    private static string NormalizeCron(string cron)
    {
        var value = (cron ?? string.Empty).Trim();
        return value.Length == 0 ? "0 */6 * * *" : Regex.Replace(value, @"\s+", " ");
    }

    public static void OnConfigurationUpdated(string previousSmartJson = null)
    {
        if (Volatile.Read(ref _writingState) == 1)
        {
            return;
        }

        SmartCollectionsState state;
        try
        {
            state = Parse(Plugin.Instance?.Configuration?.SmartCollections);
        }
        catch
        {
            return;
        }

        var now = DateTimeOffset.UtcNow;
        var dueAt = now.AddSeconds(1);
        var toQueue = new List<string>();
        var hasImport = !string.IsNullOrWhiteSpace(state.ImportRequestId);

        lock (ScheduleLock)
        {
            // 构造函数阶段 XML 配置尚未加载时 ItemSignatures 可能不完整，用更新前的旧配置补齐基线，避免把全部存量当新增。
            if (!string.IsNullOrWhiteSpace(previousSmartJson))
            {
                var previous = Parse(previousSmartJson);
                foreach (var oldItem in previous.Items ?? new List<SmartCollectionDefinition>())
                {
                    if (!string.IsNullOrWhiteSpace(oldItem.Id) && !ItemSignatures.ContainsKey(oldItem.Id))
                    {
                        ItemSignatures[oldItem.Id] = ComputeItemSignature(oldItem);
                        IntervalNextDueUtc[oldItem.Id] = now.AddMinutes(NormalizeInterval(oldItem.SyncIntervalMinutes));
                    }
                }
            }

            var seen = new HashSet<string>(StringComparer.Ordinal);
            foreach (var item in state.Items ?? new List<SmartCollectionDefinition>())
            {
                if (string.IsNullOrWhiteSpace(item.Id))
                {
                    continue;
                }

                seen.Add(item.Id);
                var signature = ComputeItemSignature(item);
                var isNewOrChanged = !ItemSignatures.TryGetValue(item.Id, out var oldSignature) ||
                    !string.Equals(signature, oldSignature, StringComparison.Ordinal);
                if (!isNewOrChanged)
                {
                    continue;
                }

                ItemSignatures[item.Id] = signature;
                IntervalNextDueUtc[item.Id] = now.AddMinutes(NormalizeInterval(item.SyncIntervalMinutes));
                toQueue.Add(item.Id);
            }

            foreach (var staleId in ItemSignatures.Keys.Where(id => !seen.Contains(id)).ToList())
            {
                ItemSignatures.Remove(staleId);
                PendingDueUtc.Remove(staleId);
                IntervalNextDueUtc.Remove(staleId);
                CronLastMinuteKey.Remove(staleId);
                CronInvalidLogged.Remove(staleId);
            }
        }

        if (hasImport)
        {
            Log("检测到智能收藏导入请求，开始全量同步");
            ScheduleSync(TimeSpan.FromSeconds(1));
            return;
        }

        if (toQueue.Count == 0)
        {
            return;
        }

        lock (ScheduleLock)
        {
            foreach (var id in toQueue)
            {
                PendingDueUtc[id] = dueAt;
            }
        }

        Log($"检测到 {toQueue.Count} 个智能收藏定义变更，已加入即时同步队列");
    }

    public static void OnLibraryChanged(bool structural = true)
    {
        // 合集同步本身会写库并触发 ItemUpdated/Added 事件，忽略这类自回声避免二次连锁同步。
        if (Volatile.Read(ref _syncDepth) > 0 ||
            DateTimeOffset.UtcNow.Ticks < Interlocked.Read(ref _libraryEventSuppressUntilTicks))
        {
            return;
        }

        var now = DateTimeOffset.UtcNow;
        lock (ScheduleLock)
        {
            // 元数据/图片保存会持续触发 ItemUpdated；限制非结构性变更为最多每 2 分钟排队一次，
            // 避免刮削/播放进度期间 19 条智能收藏反复全量重算和写配置。
            if (!structural && now - _lastMetadataRealtimeQueueUtc < TimeSpan.FromMinutes(2))
            {
                return;
            }
            _lastMetadataRealtimeQueueUtc = now;
        }

        QueueRealtimeDebounce(requireUserData: false);
    }

    public static void OnUserDataChanged()
    {
        // 播放进度/已看状态保存频繁发生；只有规则真正使用用户数据字段时才触发实时同步。
        QueueRealtimeDebounce(requireUserData: true);
    }

    private static void QueueRealtimeDebounce(bool requireUserData)
    {
        var state = Parse(Plugin.Instance?.Configuration?.SmartCollections);
        if (state.Items == null)
        {
            return;
        }

        var realtimeIds = state.Items
            .Where(item => item.Enabled && NormalizeSyncMode(item.SyncMode) == "realtime" &&
                !string.IsNullOrWhiteSpace(item.Id) &&
                (!requireUserData || SmartRuleEvaluator.NeedsUserData(item.Rules)))
            .Select(item => item.Id)
            .ToList();
        if (realtimeIds.Count == 0)
        {
            return;
        }

        var now = DateTimeOffset.UtcNow;
        var dueAt = now.AddSeconds(15);
        lock (ScheduleLock)
        {
            foreach (var id in realtimeIds)
            {
                // 已在队列中的保留更早触发时间，避免长时间连续扫描导致一直推迟。
                if (!PendingDueUtc.TryGetValue(id, out var existing) || dueAt < existing)
                {
                    PendingDueUtc[id] = dueAt;
                }
            }
        }
    }

    public static bool WaitForSyncGate(TimeSpan timeout)
    {
        return SyncGate.Wait(timeout);
    }

    public static void ReleaseSyncGate()
    {
        SyncGate.Release();
    }

    public static void ScheduleSync(TimeSpan delay)
    {
        if (_libraryManager == null || _collectionManager == null)
        {
            return;
        }

        var state = Parse(Plugin.Instance?.Configuration?.SmartCollections);
        var ids = (state.Items ?? new List<SmartCollectionDefinition>())
            .Where(item => item.Enabled && !string.IsNullOrWhiteSpace(item.Id))
            .Select(item => item.Id)
            .ToList();
        var dueAt = DateTimeOffset.UtcNow + delay;
        lock (ScheduleLock)
        {
            foreach (var id in ids)
            {
                PendingDueUtc[id] = dueAt;
            }
        }
    }

    private static void SchedulerTick()
    {
        if (Interlocked.Exchange(ref _schedulerBusy, 1) != 0)
        {
            return;
        }

        List<string> dueIds;
        try
        {
            var now = DateTimeOffset.UtcNow;
            var localNow = DateTimeOffset.Now;
            var minuteKey = localNow.ToString("yyyyMMddHHmm", CultureInfo.InvariantCulture);
            dueIds = new List<string>();

            lock (ScheduleLock)
            {
                foreach (var pair in PendingDueUtc.ToList())
                {
                    if (pair.Value <= now)
                    {
                        PendingDueUtc.Remove(pair.Key);
                        dueIds.Add(pair.Key);
                    }
                }

                var current = Parse(Plugin.Instance?.Configuration?.SmartCollections);
                foreach (var item in current.Items ?? new List<SmartCollectionDefinition>())
                {
                    if (!item.Enabled || string.IsNullOrWhiteSpace(item.Id) || dueIds.Contains(item.Id))
                    {
                        continue;
                    }

                    var mode = NormalizeSyncMode(item.SyncMode);
                    if (mode == "interval")
                    {
                        var interval = TimeSpan.FromMinutes(NormalizeInterval(item.SyncIntervalMinutes));
                        if (!IntervalNextDueUtc.TryGetValue(item.Id, out var nextDue))
                        {
                            IntervalNextDueUtc[item.Id] = now.Add(interval);
                        }
                        else if (nextDue <= now)
                        {
                            IntervalNextDueUtc[item.Id] = now.Add(interval);
                            dueIds.Add(item.Id);
                        }
                    }
                    else if (mode == "cron")
                    {
                        var cron = NormalizeCron(item.SyncCron);
                        if (!IsValidCronExpression(cron))
                        {
                            if (CronInvalidLogged.Add(item.Id))
                            {
                                Log($"智能收藏「{item.Name}」Cron 表达式无效：{cron}");
                            }
                            continue;
                        }

                        CronInvalidLogged.Remove(item.Id);
                        if (CronLastMinuteKey.TryGetValue(item.Id, out var lastKey) &&
                            string.Equals(lastKey, minuteKey, StringComparison.Ordinal))
                        {
                            continue;
                        }

                        if (IsCronMatch(cron, localNow.DateTime))
                        {
                            CronLastMinuteKey[item.Id] = minuteKey;
                            dueIds.Add(item.Id);
                        }
                    }
                }
            }
        }
        catch (Exception exception)
        {
            Log("智能收藏调度检查异常: " + exception.Message);
            dueIds = new List<string>();
        }

        if (dueIds.Count == 0)
        {
            Interlocked.Exchange(ref _schedulerBusy, 0);
            return;
        }

        _ = Task.Run(async () =>
        {
            try
            {
                await SyncItemsAsync(dueIds, CancellationToken.None).ConfigureAwait(false);
            }
            catch (Exception exception)
            {
                Log("智能收藏调度同步异常: " + exception.Message);
            }
            finally
            {
                Interlocked.Exchange(ref _schedulerBusy, 0);
            }
        });
    }

    public static Task SyncAllAsync(CancellationToken cancellationToken)
        => SyncCoreAsync(null, cancellationToken);

    public static Task SyncItemsAsync(IEnumerable<string> ids, CancellationToken cancellationToken)
        => SyncCoreAsync(new HashSet<string>(ids ?? Enumerable.Empty<string>(), StringComparer.Ordinal), cancellationToken);

    private static async Task SyncCoreAsync(HashSet<string> targetIds, CancellationToken cancellationToken)
    {
        if (_libraryManager == null || _collectionManager == null)
        {
            return;
        }

        await SyncGate.WaitAsync(cancellationToken).ConfigureAwait(false);
        Interlocked.Increment(ref _syncDepth);

        try
        {
            var plugin = Plugin.Instance;
            if (plugin?.Configuration == null)
            {
                return;
            }

            var state = Parse(plugin.Configuration.SmartCollections);

            // 导入 Smart Playlist 现有定义（按请求触发一次；无论目录是否存在都消费并清除请求 Id，避免后续保存配置反复触发全量同步）。
            if (!string.IsNullOrWhiteSpace(state.ImportRequestId))
            {
                try
                {
                    TryImportSmartPlaylists(state);
                }
                catch (Exception exception)
                {
                    Log("导入 SmartPlaylist 失败: " + exception);
                }

                state.ImportRequestId = string.Empty;
                SaveState(state);
                state = Parse(plugin.Configuration.SmartCollections);
                targetIds = null;
            }

            if (state.Items == null || state.Items.Count == 0)
            {
                return;
            }

            var candidates = LoadCandidates();
            if (targetIds != null)
            {
                Log($"开始局部同步智能收藏 | 目标={targetIds.Count} | 候选影片={candidates.Count}");
            }
            else
            {
                Log($"开始全量同步智能收藏 | 定义={state.Items.Count} | 候选影片={candidates.Count}");
            }

            var changed = false;
            foreach (var definition in state.Items)
            {
                cancellationToken.ThrowIfCancellationRequested();

                if (targetIds != null && (definition.Id == null || !targetIds.Contains(definition.Id)))
                {
                    continue;
                }

                if (!definition.Enabled)
                {
                    if (!string.Equals(definition.LastStatus, "已停用", StringComparison.Ordinal))
                    {
                        definition.LastStatus = "已停用";
                        changed = true;
                    }

                    continue;
                }

                try
                {
                    var needsPeople = SmartRuleEvaluator.NeedsPeople(definition.Rules);
                    var needsUserData = SmartRuleEvaluator.NeedsUserData(definition.Rules);
                    var user = needsUserData ? ResolveUser(definition.UserId) : null;
                    if (needsUserData && user == null)
                    {
                        Log($"智能收藏「{definition.Name}」包含用户条件，但没有有效的用户（UserId={definition.UserId}）");
                    }

                    var matched = candidates
                        .Where(candidate => SmartRuleEvaluator.Matches(definition.Rules, BuildContext(candidate,
                            needsPeople, needsUserData ? user : null)))
                        .ToList();
                    matched = PromoteEpisodesToSeries(matched, candidates);
                    matched = ApplyOrderAndLimit(matched, definition);

                    var status = await SyncCollectionAsync(definition, matched, cancellationToken)
                        .ConfigureAwait(false);
                    definition.LastCount = matched.Count;
                    definition.LastMovieCount = matched.Count(c => c.Item is Movie);
                    definition.LastSeriesCount = matched.Count(c => c.Item is Episode || c.Item is Series);
                    definition.LastStatus = status;
                    definition.LastSyncAt = DateTimeOffset.Now.ToString("o", CultureInfo.InvariantCulture);
                    changed = true;

                    Log($"智能收藏同步 | {definition.Name} | 匹配={matched.Count} | {status}");
                }
                catch (Exception exception)
                {
                    definition.LastStatus = "同步失败：" + exception.Message;
                    definition.LastSyncAt = DateTimeOffset.Now.ToString("o", CultureInfo.InvariantCulture);
                    changed = true;
                    Log($"智能收藏同步失败 | {definition.Name} | {exception}");
                }
            }

            if (changed)
            {
                SaveState(state);
            }
        }
        catch (OperationCanceledException)
        {
        }
        catch (Exception exception)
        {
            Log("智能收藏同步异常: " + exception);
        }
        finally
        {
            Interlocked.Exchange(ref _libraryEventSuppressUntilTicks,
                DateTimeOffset.UtcNow.AddSeconds(10).Ticks);
            Interlocked.Decrement(ref _syncDepth);
            SyncGate.Release();
        }
    }

#if __EMBY__
    private static MediaBrowser.Controller.Entities.User ResolveUser(string userId)
    {
        if (_userManager == null || string.IsNullOrWhiteSpace(userId) ||
            !Guid.TryParse(userId, out var guid))
        {
            return null;
        }

        return _userManager.GetUserById(guid);
    }
#else
    private static User ResolveUser(string userId)
    {
        if (_userManager == null || string.IsNullOrWhiteSpace(userId) ||
            !Guid.TryParse(userId, out var guid))
        {
            return null;
        }

        return _userManager.GetUserById(guid);
    }
#endif

    private sealed class Candidate
    {
        public BaseItem Item { get; init; }
        public IReadOnlyList<PersonInfo> People { get; set; }
        public string Key { get; init; }
    }

    private static SmartRuleContext BuildContext(Candidate candidate, bool needsPeople,
#if __EMBY__
        MediaBrowser.Controller.Entities.User user)
#else
        User user)
#endif
    {
        var context = new SmartRuleContext
        {
            Item = candidate.Item,
            People = needsPeople ? EnsurePeople(candidate) : null
        };

        if (user != null && _userDataManager != null)
        {
            try
            {
                context.UserData = _userDataManager.GetUserData(user, candidate.Item);
            }
            catch
            {
            }
        }

        return context;
    }

    private static IReadOnlyList<PersonInfo> EnsurePeople(Candidate candidate)
    {
        if (candidate.People != null)
        {
            return candidate.People;
        }

#if __EMBY__
        candidate.People = _libraryManager.GetItemPeople(candidate.Item) ?? new List<PersonInfo>();
#else
        candidate.People = _libraryManager.GetPeople(candidate.Item) ?? new List<PersonInfo>();
#endif
        return candidate.People;
    }

    private static List<Candidate> LoadCandidates()
    {
        var query = new InternalItemsQuery
        {
            MediaTypes = new[] { MediaType.Video },
            Recursive = true,
#if __EMBY__
            IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
#else
            IncludeItemTypes = new[] { BaseItemKind.Movie, BaseItemKind.Episode, BaseItemKind.Video, BaseItemKind.MusicVideo }
#endif
        };

        var items = (_libraryManager.GetItemList(query) ?? Enumerable.Empty<BaseItem>()).ToList();
#if __EMBY__
        var seriesItems = _libraryManager.GetItemList(new InternalItemsQuery
        {
            IncludeItemTypes = new[] { "Series" },
            Recursive = true
        }) ?? Enumerable.Empty<BaseItem>();
#else
        var seriesItems = _libraryManager.GetItemList(new InternalItemsQuery
        {
            IncludeItemTypes = new[] { BaseItemKind.Series },
            Recursive = true
        }) ?? Enumerable.Empty<BaseItem>();
#endif
        var candidates = new List<Candidate>();
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var item in items.Concat(seriesItems))
        {
            if (item == null)
            {
                continue;
            }

            var key = GetItemKey(item);
            if (!seen.Add(key))
            {
                continue;
            }

            candidates.Add(new Candidate
            {
                Item = item,
                Key = key
            });
        }

        return candidates;
    }

    private static List<Candidate> PromoteEpisodesToSeries(List<Candidate> matched, List<Candidate> allCandidates)
    {
        if (matched == null || matched.Count == 0)
        {
            return matched ?? new List<Candidate>();
        }

        var byKey = new Dictionary<string, Candidate>(StringComparer.OrdinalIgnoreCase);
        foreach (var candidate in allCandidates ?? new List<Candidate>())
        {
            if (candidate != null && !string.IsNullOrEmpty(candidate.Key))
            {
                byKey[candidate.Key] = candidate;
            }
        }

        var result = new List<Candidate>();
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        foreach (var candidate in matched)
        {
            if (candidate == null || candidate.Item == null)
            {
                continue;
            }

            var target = candidate;
            if (candidate.Item is Episode episode)
            {
                var series = ResolveSeries(episode);
                if (series != null)
                {
                    var seriesKey = GetItemKey(series);
                    if (!byKey.TryGetValue(seriesKey, out target))
                    {
                        target = new Candidate { Item = series, Key = seriesKey };
                        byKey[seriesKey] = target;
                    }
                }
            }

            if (target != null && seen.Add(target.Key))
            {
                result.Add(target);
            }
        }

        return result;
    }

    private static Series ResolveSeries(Episode episode)
    {
        if (episode == null)
        {
            return null;
        }

        try
        {
#if __EMBY__
            if (episode.SeriesId > 0)
            {
                var series = _libraryManager.GetItemById(episode.SeriesId) as Series;
                if (series != null)
                {
                    return series;
                }
            }
#else
            if (episode.SeriesId != Guid.Empty)
            {
                var series = _libraryManager.GetItemById(episode.SeriesId) as Series;
                if (series != null)
                {
                    return series;
                }
            }
#endif
        }
        catch
        {
        }

        try
        {
            var parent = episode.GetParent();
            while (parent != null)
            {
                if (parent is Series series)
                {
                    return series;
                }
                parent = parent.GetParent();
            }
        }
        catch
        {
        }

        return null;
    }

    private static string GetItemKey(BaseItem item)
    {
#if __EMBY__
        return item.InternalId.ToString(CultureInfo.InvariantCulture);
#else
        return item.Id.ToString("N");
#endif
    }

    private static List<Candidate> ApplyOrderAndLimit(List<Candidate> matched, SmartCollectionDefinition definition)
    {
        var shufflePeriod = (definition.ShufflePeriod ?? "none").ToLowerInvariant();
        List<Candidate> ordered;

        if (shufflePeriod != "none")
        {
            var periodStart = GetShufflePeriodStart(shufflePeriod);
            DateTimeOffset last;
            var hasLast = DateTimeOffset.TryParse(definition.LastShuffleAt, CultureInfo.InvariantCulture,
                DateTimeStyles.RoundtripKind, out last);
            var previous = definition.ItemIds ?? new List<string>();

            if (!hasLast || last < periodStart || previous.Count == 0)
            {
                ordered = matched.OrderBy(_ => Random.Shared.Next()).ToList();
                definition.LastShuffleAt = DateTimeOffset.Now.ToString("o", CultureInfo.InvariantCulture);
            }
            else
            {
                var positions = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                for (var i = 0; i < previous.Count; i++)
                {
                    positions[previous[i]] = i;
                }

                ordered = matched
                    .OrderBy(c => positions.TryGetValue(c.Key, out var pos) ? pos : int.MaxValue)
                    .ThenBy(c => c.Item.Name ?? string.Empty, StringComparer.OrdinalIgnoreCase)
                    .ToList();
            }
        }
        else
        {
            IEnumerable<Candidate> sorted;
            switch ((definition.OrderBy ?? string.Empty).ToLowerInvariant())
            {
                case "name":
                    sorted = matched.OrderBy(c => c.Item.Name ?? string.Empty, StringComparer.OrdinalIgnoreCase);
                    break;
                case "namedesc":
                    sorted = matched.OrderByDescending(c => c.Item.Name ?? string.Empty,
                        StringComparer.OrdinalIgnoreCase);
                    break;
                case "datecreated":
                    sorted = matched.OrderBy(c => GetDateCreated(c.Item));
                    break;
                case "datecreateddesc":
                    sorted = matched.OrderByDescending(c => GetDateCreated(c.Item));
                    break;
                case "releasedateasc":
                    sorted = matched.OrderBy(c => GetPremiereDate(c.Item) ?? DateTime.MaxValue);
                    break;
                case "ratingdesc":
                    sorted = matched.OrderByDescending(c => c.Item.CommunityRating ?? -1);
                    break;
                case "ratingasc":
                    sorted = matched.OrderBy(c => c.Item.CommunityRating ?? double.MaxValue);
                    break;
                case "random":
                    sorted = matched.OrderBy(_ => Random.Shared.Next());
                    break;
                default:
                    sorted = matched
                        .OrderByDescending(c => GetPremiereDate(c.Item) ?? DateTime.MinValue)
                        .ThenBy(c => c.Item.Name ?? string.Empty, StringComparer.OrdinalIgnoreCase);
                    break;
            }

            ordered = sorted.ToList();
        }

        if (definition.HasLimit && definition.MaxItems > 0 && ordered.Count > definition.MaxItems)
        {
            ordered = ordered.Take(definition.MaxItems).ToList();
        }

        return ordered;
    }

    private static DateTimeOffset GetShufflePeriodStart(string period)
    {
        var now = DateTimeOffset.Now;
        switch (period)
        {
            case "weekly":
                var diff = ((int)now.DayOfWeek + 6) % 7; // 周一为一周开始
                return new DateTimeOffset(now.Date.AddDays(-diff), now.Offset);
            case "monthly":
                return new DateTimeOffset(new DateTime(now.Year, now.Month, 1), now.Offset);
            default:
                return new DateTimeOffset(now.Date, now.Offset);
        }
    }

    private static DateTime? GetPremiereDate(BaseItem item)
    {
#if __EMBY__
        return item.PremiereDate?.UtcDateTime;
#else
        return item.PremiereDate;
#endif
    }

    private static DateTime GetDateCreated(BaseItem item)
    {
#if __EMBY__
        return item.DateCreated.UtcDateTime;
#else
        return item.DateCreated;
#endif
    }

    private static BoxSet FindCollection(SmartCollectionDefinition definition)
    {
        if (string.IsNullOrWhiteSpace(definition.CollectionId))
        {
            return null;
        }

#if __EMBY__
        if (!long.TryParse(definition.CollectionId, NumberStyles.Integer, CultureInfo.InvariantCulture, out var id))
        {
            return null;
        }

        return _libraryManager.GetItemById(id) as BoxSet;
#else
        if (!Guid.TryParse(definition.CollectionId, out var id))
        {
            return null;
        }

        return _libraryManager.GetItemById(id) as BoxSet;
#endif
    }

    private static async Task<string> SyncCollectionAsync(SmartCollectionDefinition definition,
        List<Candidate> matched, CancellationToken cancellationToken)
    {
        var targetKeys = matched.Select(c => c.Key).Distinct(StringComparer.OrdinalIgnoreCase).ToList();
        var collection = FindCollection(definition);

        if (collection == null)
        {
            if (matched.Count == 0)
            {
                definition.CollectionId = string.Empty;
                definition.ItemIds = new List<string>();
                return "没有匹配的影片";
            }

#if __EMBY__
            var options = new CollectionCreationOptions
            {
                Name = definition.Name,
                ItemIdList = matched.Select(c => c.Item.InternalId).Distinct().ToArray()
            };
            collection = await _collectionManager.CreateCollection(options).ConfigureAwait(false);
#else
            var options = new CollectionCreationOptions
            {
                Name = definition.Name,
                ItemIdList = matched.Select(c => c.Item.Id.ToString("N")).Distinct().ToList()
            };
            collection = await _collectionManager.CreateCollectionAsync(options).ConfigureAwait(false);
#endif
            if (collection == null)
            {
                throw new InvalidOperationException("创建合集失败");
            }

            definition.CollectionId = GetStorageId(collection);
            definition.ItemIds = targetKeys;
            return $"已创建合集（{matched.Count} 部）";
        }

        // 改名同步到合集。
        if (!string.IsNullOrWhiteSpace(definition.Name) &&
            !string.Equals(collection.Name, definition.Name, StringComparison.Ordinal))
        {
            collection.Name = definition.Name;
#if __EMBY__
            collection.UpdateToRepository(ItemUpdateType.MetadataEdit);
#else
            await _libraryManager.UpdateItemAsync(collection, null, ItemUpdateType.MetadataEdit, cancellationToken)
                .ConfigureAwait(false);
#endif
        }

#if __EMBY__
        HashSet<string> previous = null;
        try
        {
            var existingChildren = collection.GetChildren(new InternalItemsQuery()) ?? Array.Empty<BaseItem>();
            previous = new HashSet<string>(
                existingChildren.Where(child => child != null).Select(GetItemKey),
                StringComparer.OrdinalIgnoreCase);
        }
        catch
        {
        }

        if (previous == null || previous.Count == 0)
        {
            previous = new HashSet<string>(definition.ItemIds ?? new List<string>(), StringComparer.OrdinalIgnoreCase);
        }
#else
        var previous = new HashSet<string>(definition.ItemIds ?? new List<string>(), StringComparer.OrdinalIgnoreCase);
#endif
        var current = new HashSet<string>(targetKeys, StringComparer.OrdinalIgnoreCase);
        var added = matched.Where(candidate => !previous.Contains(candidate.Key)).ToList();
        var removedKeys = previous.Where(key => !current.Contains(key)).ToList();

#if __EMBY__
        if (added.Count > 0)
        {
            await _collectionManager.AddToCollection(collection.InternalId,
                    added.Select(c => c.Item.InternalId).Distinct().ToArray())
                .ConfigureAwait(false);
        }

        if (removedKeys.Count > 0)
        {
            var removedIds = removedKeys
                .Select(key => long.TryParse(key, NumberStyles.Integer, CultureInfo.InvariantCulture, out var id)
                    ? id
                    : 0)
                .Where(id => id > 0)
                .ToArray();
            if (removedIds.Length > 0)
            {
                _collectionManager.RemoveFromCollection(collection, removedIds);
            }
        }
#else
        if (added.Count > 0)
        {
            await _collectionManager.AddToCollectionAsync(collection.Id,
                    added.Select(c => c.Item.Id).Distinct().ToList())
                .ConfigureAwait(false);
        }

        if (removedKeys.Count > 0)
        {
            var removedIds = removedKeys
                .Select(key => Guid.TryParse(key, out var id) ? id : Guid.Empty)
                .Where(id => id != Guid.Empty)
                .ToList();
            if (removedIds.Count > 0)
            {
                await _collectionManager.RemoveFromCollectionAsync(collection.Id, removedIds).ConfigureAwait(false);
            }
        }
#endif

        definition.CollectionId = GetStorageId(collection);
        definition.ItemIds = targetKeys;
        return $"已同步（新增 {added.Count}，移除 {removedKeys.Count}）";
    }

    private static string GetStorageId(BoxSet collection)
    {
#if __EMBY__
        return collection.InternalId.ToString(CultureInfo.InvariantCulture);
#else
        return collection.Id.ToString("N");
#endif
    }

    private static void SaveState(SmartCollectionsState state)
    {
        try
        {
            var plugin = Plugin.Instance;
            if (plugin?.Configuration == null)
            {
                return;
            }

            // 重新读取最新配置，只合并运行状态字段，避免覆盖用户在同步期间的修改。
            var latest = Parse(plugin.Configuration.SmartCollections);
            latest.ImportRequestId = state.ImportRequestId ?? string.Empty;

            var byId = (state.Items ?? new List<SmartCollectionDefinition>())
                .Where(item => !string.IsNullOrWhiteSpace(item.Id))
                .GroupBy(item => item.Id)
                .ToDictionary(group => group.Key, group => group.Last());

            foreach (var item in latest.Items ?? new List<SmartCollectionDefinition>())
            {
                if (item.Id != null && byId.TryGetValue(item.Id, out var synced))
                {
                    item.CollectionId = synced.CollectionId;
                    item.ItemIds = synced.ItemIds;
                    item.LastCount = synced.LastCount;
                    item.LastMovieCount = synced.LastMovieCount;
                    item.LastSeriesCount = synced.LastSeriesCount;
                    item.LastSyncAt = synced.LastSyncAt;
                    item.LastStatus = synced.LastStatus;
                    item.LastShuffleAt = synced.LastShuffleAt;
                }
            }

            // 新导入的条目（latest 里没有）追加进去。
            var latestIds = new HashSet<string>(latest.Items?.Select(item => item.Id) ?? Enumerable.Empty<string>(),
                StringComparer.OrdinalIgnoreCase);
            foreach (var item in state.Items ?? new List<SmartCollectionDefinition>())
            {
                if (!string.IsNullOrWhiteSpace(item.Id) && !latestIds.Contains(item.Id))
                {
                    latest.Items ??= new List<SmartCollectionDefinition>();
                    latest.Items.Add(item);
                }
            }

            var json = Serialize(latest);
            if (string.Equals(plugin.Configuration.SmartCollections, json, StringComparison.Ordinal))
            {
                return;
            }

            plugin.Configuration.SmartCollections = json;
            Interlocked.Exchange(ref _writingState, 1);
            try
            {
                plugin.UpdateConfiguration(plugin.Configuration);
            }
            finally
            {
                Interlocked.Exchange(ref _writingState, 0);
            }
        }
        catch (Exception exception)
        {
            Log("保存智能收藏状态失败: " + exception.Message);
        }
    }

    public static bool IsValidCronExpression(string expression)
    {
        var parts = (expression ?? string.Empty).Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length != 5)
        {
            return false;
        }

        var ranges = new[] { (0, 59), (0, 23), (1, 31), (1, 12), (0, 7) };
        for (var i = 0; i < 5; i++)
        {
            if (!TryParseCronField(parts[i], ranges[i].Item1, ranges[i].Item2, out _))
            {
                return false;
            }
        }
        return true;
    }

    private static bool IsCronMatch(string expression, DateTime localTime)
    {
        var parts = (expression ?? string.Empty).Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length != 5)
        {
            return false;
        }

        var ranges = new[] { (0, 59), (0, 23), (1, 31), (1, 12), (0, 7) };
        var matches = new bool[5];
        for (var i = 0; i < 5; i++)
        {
            if (!TryParseCronField(parts[i], ranges[i].Item1, ranges[i].Item2, out var values))
            {
                return false;
            }
            if (i == 4 && values.Remove(7))
            {
                values.Add(0); // 周日允许 0 或 7
            }
            matches[i] = values.Contains(i switch
            {
                0 => localTime.Minute,
                1 => localTime.Hour,
                2 => localTime.Day,
                3 => localTime.Month,
                _ => (int)localTime.DayOfWeek
            });
        }

        var domStar = parts[2] == "*";
        var dowStar = parts[4] == "*";
        var dayOk = domStar && dowStar || (domStar ? matches[4] : dowStar ? matches[2] : matches[2] || matches[4]);
        return matches[0] && matches[1] && matches[3] && dayOk;
    }

    private static bool TryParseCronField(string field, int min, int max, out HashSet<int> values)
    {
        values = new HashSet<int>();
        if (string.IsNullOrWhiteSpace(field))
        {
            return false;
        }

        foreach (var rawPart in field.Split(','))
        {
            var part = rawPart.Trim();
            if (part.Length == 0)
            {
                return false;
            }

            var step = 1;
            var slashIndex = part.IndexOf('/');
            if (slashIndex >= 0)
            {
                if (part.IndexOf('/', slashIndex + 1) >= 0 ||
                    !int.TryParse(part.Substring(slashIndex + 1), out step) || step <= 0)
                {
                    return false;
                }
                part = part.Substring(0, slashIndex);
            }

            int start;
            int end;
            if (part == "*")
            {
                start = min;
                end = max;
            }
            else if (part.Contains('-'))
            {
                var dash = part.Split('-');
                if (dash.Length != 2 ||
                    !int.TryParse(dash[0], out start) || !int.TryParse(dash[1], out end))
                {
                    return false;
                }
            }
            else
            {
                if (!int.TryParse(part, out start))
                {
                    return false;
                }
                end = slashIndex >= 0 ? max : start;
            }

            if (start < min || end > max || start > end)
            {
                return false;
            }

            for (var v = start; v <= end; v += step)
            {
                values.Add(v);
            }
        }
        return values.Count > 0;
    }

    private static void Log(string message)
    {
        try
        {
            _log?.Invoke(message);
        }
        catch
        {
        }
    }

    // ===== Smart Playlist（ShanePe/Emby.SmartPlaylist.Plugin）导入 =====

    private static bool TryImportSmartPlaylists(SmartCollectionsState state)
    {
        if (string.IsNullOrWhiteSpace(_dataPath))
        {
            return false;
        }

        var root = Path.Combine(_dataPath, "smartplaylists");
        if (!Directory.Exists(root))
        {
            Log("未找到 Smart Playlist 数据目录: " + root);
            return false;
        }

        var existingNames = new HashSet<string>(
            (state.Items ?? new List<SmartCollectionDefinition>()).Select(item => item.Name ?? string.Empty),
            StringComparer.OrdinalIgnoreCase);
        var added = 0;
        foreach (var directory in Directory.EnumerateDirectories(root))
        {
            string[] files;
            try
            {
                files = Directory.GetFiles(directory, "*.json");
            }
            catch
            {
                continue;
            }

            foreach (var file in files)
            {
                try
                {
                    using var document = JsonDocument.Parse(File.ReadAllText(file));
                    var definition = ConvertSmartPlaylist(document.RootElement);
                    if (definition == null || string.IsNullOrWhiteSpace(definition.Name))
                    {
                        continue;
                    }

                    if (!existingNames.Add(definition.Name))
                    {
                        continue;
                    }

                    state.Items ??= new List<SmartCollectionDefinition>();
                    state.Items.Add(definition);
                    added++;
                    Log($"已导入 SmartPlaylist：{definition.Name}");
                }
                catch (Exception exception)
                {
                    Log($"导入 SmartPlaylist 失败 | {file} | {exception.Message}");
                }
            }
        }

        Log($"SmartPlaylist 导入完成 | 新增={added}");
        return added > 0;
    }

    private static SmartCollectionDefinition ConvertSmartPlaylist(JsonElement root)
    {
        if (root.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        var name = GetString(root, "Name");
        if (string.IsNullOrWhiteSpace(name))
        {
            return null;
        }

        var definition = new SmartCollectionDefinition
        {
            Id = Guid.NewGuid().ToString(),
            Name = name.Trim(),
            Enabled = !root.TryGetProperty("Enabled", out var enabledElement) || enabledElement.ValueKind != JsonValueKind.False,
            OrderBy = "releaseDateDesc",
            ShufflePeriod = "none"
        };

        var userId = GetString(root, "UserId");
        if (!string.IsNullOrWhiteSpace(userId) && Guid.TryParse(userId, out var userGuid))
        {
            definition.UserId = userGuid.ToString("D");
        }

        var updateType = GetString(root, "UpdateType") ?? string.Empty;
        switch (updateType.ToLowerInvariant())
        {
            case "shuffledaily":
                definition.ShufflePeriod = "daily";
                break;
            case "shuffleweekly":
                definition.ShufflePeriod = "weekly";
                break;
            case "shufflemonthly":
                definition.ShufflePeriod = "monthly";
                break;
        }

        if (root.TryGetProperty("Limit", out var limitElement) && limitElement.ValueKind == JsonValueKind.Object)
        {
            definition.HasLimit = limitElement.TryGetProperty("HasLimit", out var hasLimitElement) &&
                                  hasLimitElement.ValueKind == JsonValueKind.True;
            if (limitElement.TryGetProperty("MaxItems", out var maxElement) &&
                maxElement.TryGetInt32(out var maxItems))
            {
                definition.MaxItems = maxItems;
            }

            var orderBy = GetString(limitElement, "OrderBy") ?? string.Empty;
            definition.OrderBy = MapSmartPlaylistOrder(orderBy, definition.OrderBy);
        }

        var nodes = new Dictionary<string, JsonElement>();
        if (root.TryGetProperty("RulesTree", out var treeElement) && treeElement.ValueKind == JsonValueKind.Array)
        {
            foreach (var node in treeElement.EnumerateArray())
            {
                var nodeId = GetString(node, "Id");
                if (!string.IsNullOrWhiteSpace(nodeId))
                {
                    nodes[nodeId] = node;
                }
            }

            JsonElement? rootNode = null;
            foreach (var node in treeElement.EnumerateArray())
            {
                if (node.TryGetProperty("IsRoot", out var isRoot) && isRoot.ValueKind == JsonValueKind.True)
                {
                    rootNode = node;
                    break;
                }
            }

            if (rootNode.HasValue)
            {
                definition.Rules = ConvertSmartPlaylistNode(rootNode.Value, nodes, 0) ??
                                   new SmartRuleNode { Match = "all", Children = new List<SmartRuleNode>() };
                if (definition.Rules.Match == null)
                {
                    definition.Rules = new SmartRuleNode
                    {
                        Match = "all",
                        Children = new List<SmartRuleNode> { definition.Rules }
                    };
                }
            }
        }

        return definition;
    }

    private static string MapSmartPlaylistOrder(string orderBy, string fallback)
    {
        switch ((orderBy ?? string.Empty).Trim().ToLowerInvariant())
        {
            case "name":
            case "sortname asc":
                return "name";
            case "sortname desc":
                return "nameDesc";
            case "release date asc":
                return "releaseDateAsc";
            case "release date desc":
                return "releaseDateDesc";
            case "added date asc":
                return "dateCreated";
            case "added date desc":
                return "dateCreatedDesc";
            case "community rating asc":
                return "ratingAsc";
            case "community rating desc":
                return "ratingDesc";
            case "random":
                return "random";
            default:
                return fallback;
        }
    }

    private static SmartRuleNode ConvertSmartPlaylistNode(JsonElement node, Dictionary<string, JsonElement> nodes,
        int depth)
    {
        if (depth > 16 || node.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        if (!node.TryGetProperty("Data", out var data) || data.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        var kind = GetString(data, "Kind") ?? string.Empty;
        if (string.Equals(kind, "ruleGroup", StringComparison.OrdinalIgnoreCase))
        {
            var matchMode = GetString(data, "MatchMode") ?? "All";
            var group = new SmartRuleNode
            {
                Match = string.Equals(matchMode, "Any", StringComparison.OrdinalIgnoreCase) ? "any" : "all",
                Children = new List<SmartRuleNode>()
            };

            if (node.TryGetProperty("Children", out var children) && children.ValueKind == JsonValueKind.Array)
            {
                foreach (var childIdElement in children.EnumerateArray())
                {
                    var childId = childIdElement.GetString();
                    if (string.IsNullOrWhiteSpace(childId) || !nodes.TryGetValue(childId, out var child))
                    {
                        continue;
                    }

                    if (child.TryGetProperty("Data", out var childData) &&
                        string.Equals(GetString(childData, "Kind"), "rule", StringComparison.OrdinalIgnoreCase))
                    {
                        var rule = ConvertSmartPlaylistRule(childData);
                        if (rule != null)
                        {
                            group.Children.Add(rule);
                        }
                    }
                    else
                    {
                        var subGroup = ConvertSmartPlaylistNode(child, nodes, depth + 1);
                        if (subGroup != null)
                        {
                            group.Children.Add(subGroup);
                        }
                    }
                }
            }

            return group;
        }

        if (string.Equals(kind, "rule", StringComparison.OrdinalIgnoreCase))
        {
            return ConvertSmartPlaylistRule(data);
        }

        return null;
    }

    private static SmartRuleNode ConvertSmartPlaylistRule(JsonElement data)
    {
        if (!data.TryGetProperty("Criteria", out var criteria) || criteria.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        var criteriaName = GetString(criteria, "Name") ?? string.Empty;
        var field = MapSmartPlaylistField(criteriaName);
        if (field == null)
        {
            Log($"导入时跳过不支持的规则字段：{criteriaName}");
            return null;
        }

        var opName = string.Empty;
        if (criteria.TryGetProperty("Operator", out var opElement) && opElement.ValueKind == JsonValueKind.Object)
        {
            opName = GetString(opElement, "Name") ?? string.Empty;
        }

        var valueKind = string.Empty;
        var value = string.Empty;
        var value2 = string.Empty;
        var caseSensitive = false;

        if (criteria.TryGetProperty("Value", out var valueElement) && valueElement.ValueKind == JsonValueKind.Object)
        {
            valueKind = GetString(valueElement, "Kind") ?? string.Empty;
            switch (valueKind.ToLowerInvariant())
            {
                case "string":
                case "listvalue":
                case "listmapvalue":
                    value = GetString(valueElement, "Value") ?? string.Empty;
                    break;
                case "regex":
                    value = GetString(valueElement, "Value") ?? string.Empty;
                    caseSensitive = valueElement.TryGetProperty("CaseSensitive", out var cs) &&
                                    cs.ValueKind == JsonValueKind.True;
                    if (caseSensitive)
                    {
                        value = "(?-i)" + value;
                    }

                    break;
                case "number":
                case "bool":
                    if (valueElement.TryGetProperty("Value", out var scalar))
                    {
                        value = scalar.ValueKind == JsonValueKind.String ? scalar.GetString() : scalar.GetRawText();
                    }

                    break;
                case "date":
                    if (valueElement.TryGetProperty("Value", out var dateValue))
                    {
                        value = dateValue.ValueKind == JsonValueKind.String
                            ? dateValue.GetString()
                            : dateValue.GetRawText();
                        if (DateTimeOffset.TryParse(value, CultureInfo.InvariantCulture,
                                DateTimeStyles.AllowWhiteSpaces, out var parsedDate))
                        {
                            value = parsedDate.ToString("yyyy-MM-dd");
                        }
                    }

                    break;
                case "daterange":
                case "numberrange":
                    if (valueElement.TryGetProperty("From", out var fromElement))
                    {
                        value = ElementToText(fromElement, valueKind == "daterange");
                    }

                    if (valueElement.TryGetProperty("To", out var toElement))
                    {
                        value2 = ElementToText(toElement, valueKind == "daterange");
                    }

                    break;
                case "lastperiod":
                    var periodValue = 1;
                    if (valueElement.TryGetProperty("Value", out var pv) && pv.TryGetInt32(out var parsedPeriod))
                    {
                        periodValue = parsedPeriod;
                    }

                    var periodType = GetString(valueElement, "PeriodType") ?? "Months";
                    var factor = periodType.StartsWith("Day", StringComparison.OrdinalIgnoreCase) ? 1 :
                        periodType.StartsWith("Week", StringComparison.OrdinalIgnoreCase) ? 7 : 30;
                    var cutoff = DateTime.Today.AddDays(-periodValue * factor).ToString("yyyy-MM-dd",
                        CultureInfo.InvariantCulture);
                    if (opName.IndexOf("not in", StringComparison.OrdinalIgnoreCase) >= 0)
                    {
                        return new SmartRuleNode { Field = field, Op = "before", Value = cutoff };
                    }

                    return new SmartRuleNode { Field = field, Op = "after", Value = cutoff };
                default:
                    value = string.Empty;
                    break;
            }
        }

        var op = MapSmartPlaylistOperator(opName, field, valueKind, value);
        return new SmartRuleNode
        {
            Field = field,
            Op = op,
            Value = value,
            Value2 = value2
        };
    }

    private static string ElementToText(JsonElement element, bool isDate)
    {
        if (element.ValueKind == JsonValueKind.String)
        {
            var text = element.GetString() ?? string.Empty;
            if (isDate && DateTimeOffset.TryParse(text, CultureInfo.InvariantCulture, DateTimeStyles.AllowWhiteSpaces,
                    out var parsed))
            {
                return parsed.ToString("yyyy-MM-dd");
            }

            return text;
        }

        if (element.ValueKind == JsonValueKind.Number && isDate && element.TryGetInt64(out var ms) && ms > 0)
        {
            // .NET JSON 序列化 DateTimeOffset 时可能带时间戳字段（此处兜底）。
            try
            {
                return DateTimeOffset.FromUnixTimeMilliseconds(ms).ToString("yyyy-MM-dd");
            }
            catch
            {
            }
        }

        return element.GetRawText();
    }

    private static string MapSmartPlaylistField(string criteriaName)
    {
        switch ((criteriaName ?? string.Empty).Trim().ToLowerInvariant())
        {
            case "actor\\gueststar":
                return "actors";
            case "director":
                return "directors";
            case "genre":
            case "genre (listed)":
            case "genre (tree crawl)":
                return "genres";
            case "tag":
            case "tag (tree crawl)":
                return "tags";
            case "studio":
            case "studio (tree crawl)":
                return "studios";
            case "country":
                return "country";
            case "year":
                return "year";
            case "release date":
                return "releaseDate";
            case "date added":
                return "dateCreated";
            case "date modified":
                return "dateModified";
            case "last played":
                return "lastPlayed";
            case "play count":
                return "playCount";
            case "played":
                return "played";
            case "favorite":
            case "favorite (tree crawl)":
                return "favorite";
            case "media type":
                return "mediaType";
            case "movie name":
                return "movieName";
            case "name":
                return "name";
            case "episode name":
                return "episodeName";
            case "episode":
                return "episode";
            case "season":
                return "season";
            case "series":
                return "series";
            case "overview":
                return "overview";
            case "parental rating":
                return "officialRating";
            case "path/filename":
                return "path";
            case "rating (community)":
                return "rating";
            case "rating (critic)":
                return "criticRating";
            case "rating (custom)":
                return "customRating";
            case "resolution height":
                return "resolutionHeight";
            case "resolution width":
                return "resolutionWidth";
            case "runtime(minutes)":
                return "runtime";
            case "album":
                return "album";
            case "bitrate (kbps)":
                return "bitrate";
            default:
                return null;
        }
    }

    private static string MapSmartPlaylistOperator(string opName, string field, string valueKind, string value)
    {
        var name = (opName ?? string.Empty).Trim().ToLowerInvariant();
        if (string.Equals(valueKind, "bool", StringComparison.OrdinalIgnoreCase) ||
            field == "played" || field == "favorite")
        {
            if (name == "is" || name == "is true")
            {
                return string.Equals(value, "true", StringComparison.OrdinalIgnoreCase) ? "istrue" : "isfalse";
            }

            if (name == "is not" || name == "is false")
            {
                return string.Equals(value, "true", StringComparison.OrdinalIgnoreCase) ? "isfalse" : "istrue";
            }
        }

        switch (name)
        {
            case "contains":
                return "contains";
            case "does not contain":
                return "notcontains";
            case "is":
                return "equals";
            case "is not":
                return "notequals";
            case "starts with":
                return "startswith";
            case "ends with":
                return "endswith";
            case "is empty":
                return "isempty";
            case "regular expression (match)":
                return "regex";
            case "regular expression (no match)":
                return "notregex";
            case "is greater than":
                return "gt";
            case "is less than":
                return "lt";
            case "is in the range":
                return "between";
            case "is before":
                return "before";
            case "is after":
                return "after";
            case "is true":
                return "istrue";
            case "is false":
                return "isfalse";
            default:
                return "contains";
        }
    }

    private static string GetString(JsonElement element, string property)
    {
        if (element.ValueKind == JsonValueKind.Object && element.TryGetProperty(property, out var value))
        {
            if (value.ValueKind == JsonValueKind.String)
            {
                return value.GetString();
            }

            if (value.ValueKind == JsonValueKind.Number || value.ValueKind == JsonValueKind.True ||
                value.ValueKind == JsonValueKind.False)
            {
                return value.GetRawText();
            }
        }

        return null;
    }
}
