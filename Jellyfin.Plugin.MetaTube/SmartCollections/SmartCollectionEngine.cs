using System.Globalization;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;
using MediaBrowser.Controller.Collections;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Entities.Movies;
using MediaBrowser.Controller.Library;
using MediaBrowser.Model.Entities;
#if !__EMBY__
using Jellyfin.Data.Enums;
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

    private static ILibraryManager _libraryManager;
    private static ICollectionManager _collectionManager;
    private static Action<string> _log;
    private static Timer _timer;
    private static int _writingState;
    private static string _lastSignature = string.Empty;

    public static void Initialize(ILibraryManager libraryManager, ICollectionManager collectionManager,
        Action<string> log)
    {
        _libraryManager = libraryManager;
        _collectionManager = collectionManager;
        _log = log;

        try
        {
            var current = Parse(Plugin.Instance?.Configuration?.SmartCollections);
            _lastSignature = ComputeSignature(current);
        }
        catch
        {
            _lastSignature = string.Empty;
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

    private static string ComputeSignature(SmartCollectionsState state)
    {
        if (state == null)
        {
            return string.Empty;
        }

        var signatureSource = new
        {
            state.RequestId,
            Items = (state.Items ?? new List<SmartCollectionDefinition>()).Select(item => new
            {
                item.Id,
                item.Name,
                item.Enabled,
                item.Rules,
                item.HasLimit,
                item.MaxItems,
                item.OrderBy
            }).ToList()
        };
        return JsonSerializer.Serialize(signatureSource, JsonOptions);
    }

    public static void OnConfigurationUpdated()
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

        var signature = ComputeSignature(state);
        if (string.Equals(signature, _lastSignature, StringComparison.Ordinal))
        {
            return;
        }

        _lastSignature = signature;
        if (state.Items == null || state.Items.Count == 0)
        {
            return;
        }

        Log("检测到智能收藏配置变化，开始同步");
        ScheduleSync(TimeSpan.FromMilliseconds(200));
    }

    public static void OnLibraryChanged()
    {
        var state = Parse(Plugin.Instance?.Configuration?.SmartCollections);
        if (state.Items == null || !state.Items.Any(item => item.Enabled))
        {
            return;
        }

        ScheduleSync(TimeSpan.FromSeconds(30));
    }

    public static void ScheduleSync(TimeSpan delay)
    {
        if (_libraryManager == null || _collectionManager == null)
        {
            return;
        }

        if (_timer == null)
        {
            _timer = new Timer(_ => _ = Task.Run(() => SyncAllAsync(CancellationToken.None)),
                null, Timeout.InfiniteTimeSpan, Timeout.InfiniteTimeSpan);
        }

        _timer.Change(delay, Timeout.InfiniteTimeSpan);
    }

    public static async Task SyncAllAsync(CancellationToken cancellationToken)
    {
        if (_libraryManager == null || _collectionManager == null)
        {
            return;
        }

        if (!await SyncGate.WaitAsync(0, cancellationToken).ConfigureAwait(false))
        {
            return;
        }

        try
        {
            var plugin = Plugin.Instance;
            if (plugin?.Configuration == null)
            {
                return;
            }

            var state = Parse(plugin.Configuration.SmartCollections);
            if (state.Items == null || state.Items.Count == 0)
            {
                return;
            }

            var candidates = LoadCandidates();
            Log($"开始同步智能收藏 | 定义={state.Items.Count} | 候选影片={candidates.Count}");

            var changed = false;
            foreach (var definition in state.Items)
            {
                cancellationToken.ThrowIfCancellationRequested();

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
                    var needsPeople = RulesNeedPeople(definition.Rules);
                    var matched = candidates
                        .Where(candidate => SmartRuleEvaluator.Matches(definition.Rules, candidate.Item,
                            needsPeople ? EnsurePeople(candidate) : null))
                        .ToList();
                    matched = ApplyOrderAndLimit(matched, definition);

                    var status = await SyncCollectionAsync(definition, matched, cancellationToken)
                        .ConfigureAwait(false);
                    definition.LastCount = matched.Count;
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
            SyncGate.Release();
        }
    }

    private sealed class Candidate
    {
        public BaseItem Item { get; init; }
        public IReadOnlyList<PersonInfo> People { get; set; }
        public string Key { get; init; }
    }

    private static bool RulesNeedPeople(SmartRuleNode node)
    {
        if (node == null)
        {
            return false;
        }

        if (node.IsGroup)
        {
            return (node.Children ?? new List<SmartRuleNode>()).Any(RulesNeedPeople);
        }

        return string.Equals(node.Field, "actors", StringComparison.OrdinalIgnoreCase) ||
               string.Equals(node.Field, "directors", StringComparison.OrdinalIgnoreCase);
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

        IEnumerable<BaseItem> items = _libraryManager.GetItemList(query) ?? Enumerable.Empty<BaseItem>();
        var candidates = new List<Candidate>();
        foreach (var item in items)
        {
            if (item == null)
            {
                continue;
            }

            candidates.Add(new Candidate
            {
                Item = item,
                Key = GetItemKey(item)
            });
        }

        return candidates;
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
        IEnumerable<Candidate> ordered;
        switch ((definition.OrderBy ?? string.Empty).ToLowerInvariant())
        {
            case "name":
                ordered = matched.OrderBy(c => c.Item.Name ?? string.Empty, StringComparer.OrdinalIgnoreCase);
                break;
            case "namedesc":
                ordered = matched.OrderByDescending(c => c.Item.Name ?? string.Empty, StringComparer.OrdinalIgnoreCase);
                break;
            case "datecreated":
                ordered = matched.OrderBy(c => GetDateCreated(c.Item));
                break;
            case "datecreateddesc":
                ordered = matched.OrderByDescending(c => GetDateCreated(c.Item));
                break;
            case "releasedateasc":
                ordered = matched.OrderBy(c => GetPremiereDate(c.Item) ?? DateTime.MaxValue);
                break;
            case "ratingdesc":
                ordered = matched.OrderByDescending(c => c.Item.CommunityRating ?? -1);
                break;
            case "random":
                ordered = matched.OrderBy(_ => Random.Shared.Next());
                break;
            default:
                ordered = matched
                    .OrderByDescending(c => GetPremiereDate(c.Item) ?? DateTime.MinValue)
                    .ThenBy(c => c.Item.Name ?? string.Empty, StringComparer.OrdinalIgnoreCase);
                break;
        }

        var list = ordered.ToList();
        if (definition.HasLimit && definition.MaxItems > 0 && list.Count > definition.MaxItems)
        {
            list = list.Take(definition.MaxItems).ToList();
        }

        return list;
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

        var previous = new HashSet<string>(definition.ItemIds ?? new List<string>(), StringComparer.OrdinalIgnoreCase);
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
                    item.LastSyncAt = synced.LastSyncAt;
                    item.LastStatus = synced.LastStatus;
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
}
