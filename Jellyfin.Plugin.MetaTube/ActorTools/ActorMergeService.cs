using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
#if !__EMBY__
using Microsoft.Extensions.Logging;
#endif

namespace Jellyfin.Plugin.MetaTube.ActorTools;

public sealed class ActorMergeRequest
{
    public string RequestId { get; set; } = string.Empty;
    public string KeepId { get; set; } = string.Empty;
    public string RemoveId { get; set; } = string.Empty;
}

public sealed class ActorMergeResult
{
    public string RequestId { get; set; } = string.Empty;
    public bool Ok { get; set; }
    public string Message { get; set; } = string.Empty;
    public string KeepName { get; set; } = string.Empty;
    public string RemoveName { get; set; } = string.Empty;
    public int UpdatedItems { get; set; }
}

public static class ActorMergeService
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    private static ILibraryManager _libraryManager;
    private static Action<string> _log;
    private static int _busy;
    private static int _writingState;
    private static string _lastHandledRequestId = string.Empty;

    public static void Initialize(ILibraryManager libraryManager, Action<string> log)
    {
        _libraryManager = libraryManager;
        _log = log;
        try
        {
            var result = ParseResult(Plugin.Instance?.Configuration?.ActorMergeResult);
            if (result != null && !string.IsNullOrWhiteSpace(result.RequestId))
            {
                _lastHandledRequestId = result.RequestId;
            }
        }
        catch
        {
        }
    }

    public static void OnConfigurationUpdated()
    {
        if (Volatile.Read(ref _writingState) == 1 || _libraryManager == null)
        {
            return;
        }

        ActorMergeRequest request;
        try
        {
            request = ParseRequest(Plugin.Instance?.Configuration?.ActorMergeRequest);
        }
        catch (Exception exception)
        {
            Log("解析演员合并请求失败: " + exception.Message);
            return;
        }

        if (request == null || string.IsNullOrWhiteSpace(request.RequestId) ||
            string.Equals(request.RequestId, _lastHandledRequestId, StringComparison.Ordinal))
        {
            return;
        }

        if (Interlocked.Exchange(ref _busy, 1) == 1)
        {
            return;
        }

        _lastHandledRequestId = request.RequestId;
        Task.Run(() =>
        {
            ActorMergeResult result;
            try
            {
                result = MergeAsync(request).GetAwaiter().GetResult();
            }
            catch (Exception exception)
            {
                result = new ActorMergeResult
                {
                    RequestId = request.RequestId,
                    Ok = false,
                    Message = "合并失败：" + exception.Message
                };
                Log("演员合并异常: " + exception);
            }

            try
            {
                SaveResult(result);
            }
            finally
            {
                Interlocked.Exchange(ref _busy, 0);
            }

            try
            {
                OnConfigurationUpdated();
            }
            catch
            {
            }
        });
    }

    private static ActorMergeRequest ParseRequest(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return null;
        }

        return JsonSerializer.Deserialize<ActorMergeRequest>(json, JsonOptions);
    }

    private static ActorMergeResult ParseResult(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return null;
        }

        return JsonSerializer.Deserialize<ActorMergeResult>(json, JsonOptions);
    }

#if __EMBY__
    private static Task<ActorMergeResult> MergeAsync(ActorMergeRequest request)
    {
        var result = new ActorMergeResult
        {
            RequestId = request.RequestId
        };

        if (!long.TryParse(request.KeepId, out var keepInternalId) ||
            !long.TryParse(request.RemoveId, out var removeInternalId))
        {
            result.Message = "无效的演员 ID";
            return Task.FromResult(result);
        }

        if (keepInternalId == removeInternalId)
        {
            result.Message = "不能合并到自身";
            return Task.FromResult(result);
        }

        var keep = _libraryManager.GetItemById(keepInternalId) as Person;
        var remove = _libraryManager.GetItemById(removeInternalId) as Person;
        if (keep == null || remove == null)
        {
            result.Message = keep == null ? "未找到要保留的演员" : "未找到要合并的演员";
            return Task.FromResult(result);
        }

        result.KeepName = keep.Name;
        result.RemoveName = remove.Name;

        var items = _libraryManager.GetItemList(new InternalItemsQuery
        {
            PersonIds = new[] { remove.InternalId },
            Recursive = true
        }) ?? Array.Empty<BaseItem>();

        var updatedCount = 0;
        var failedCount = 0;
        foreach (var item in items)
        {
            try
            {
                var people = _libraryManager.GetItemPeople(item);
                if (people == null || people.Count == 0)
                {
                    continue;
                }

                var hasRemoved = people.Any(person => IsSamePerson(person, remove));
                if (!hasRemoved)
                {
                    continue;
                }

                var updated = new List<PersonInfo>();
                var keepAdded = people.Any(person => IsSamePerson(person, keep));
                foreach (var person in people)
                {
                    if (IsSamePerson(person, remove))
                    {
                        if (!keepAdded)
                        {
                            var replacement = ClonePerson(person, keep);
                            updated.Add(replacement);
                            keepAdded = true;
                        }

                        continue;
                    }

                    updated.Add(person);
                }

                _libraryManager.UpdatePeople(item, updated, false);
                _libraryManager.UpdateItem(item, null, ItemUpdateType.MetadataEdit);
                updatedCount++;
            }
            catch (Exception exception)
            {
                failedCount++;
                Log("更新影片演员失败 | " + item.Name + " | " + exception.Message);
            }
        }

        if (failedCount > 0)
        {
            result.Ok = false;
            result.UpdatedItems = updatedCount;
            result.Message = $"有 {failedCount} 部影片更新失败，已保留源演员「{remove.Name}」";
            Log("演员合并中止 | " + result.Message);
            return Task.FromResult(result);
        }

        try
        {
            _libraryManager.DeleteItem(remove, new DeleteOptions
            {
                DeleteFileLocation = false,
                DeleteFromExternalProvider = false
            });
        }
        catch (Exception exception)
        {
            Log("删除重复演员失败 | " + remove.Name + " | " + exception.Message);
        }

        result.Ok = true;
        result.UpdatedItems = updatedCount;
        result.Message = $"已合并「{remove.Name}」→「{keep.Name}」，更新 {updatedCount} 部影片";
        Log("演员合并完成 | " + result.Message);
        return Task.FromResult(result);
    }

    private static bool IsSamePerson(PersonInfo person, Person target)
    {
        return person.Id == target.InternalId ||
               string.Equals(person.Name, target.Name, StringComparison.OrdinalIgnoreCase);
    }

    private static PersonInfo ClonePerson(PersonInfo source, Person target)
    {
        return new PersonInfo
        {
            Id = target.InternalId,
            Guid = target.Id,
            Name = target.Name,
            Role = source.Role,
            Type = source.Type,
            ImageUrl = source.ImageUrl,
            ProviderIds = target.ProviderIds,
            ItemId = source.ItemId
        };
    }
#else
    private static Task<ActorMergeResult> MergeAsync(ActorMergeRequest request)
    {
        return Task.FromResult(new ActorMergeResult
        {
            RequestId = request.RequestId,
            Ok = false,
            Message = "演员合并目前仅支持 Emby"
        });
    }
#endif

#if __EMBY__
    private static readonly object EnforceLock = new();
    private static readonly HashSet<long> PendingEnforceIds = new();
    private static readonly Dictionary<string, Person> EnforcePersonCache = new(StringComparer.OrdinalIgnoreCase);
    private static Timer _enforceTimer;
    private static int _enforcingBusy;

    // 影片新增或元数据刷新后触发：若演员名命中别名映射表则强制替换为规范目标名（延迟合并防抖）。
    public static void SchedulePeopleEnforce(long videoInternalId)
    {
        if (_libraryManager == null || videoInternalId <= 0)
        {
            return;
        }

        try
        {
            var config = Plugin.Instance?.Configuration;
            if (config == null || string.IsNullOrWhiteSpace(config.ActorAliasMappings))
            {
                return;
            }

            var state = ActorNameMapping.Parse(config.ActorAliasMappings);
            if (state.Groups == null || state.Groups.Count == 0)
            {
                return;
            }
        }
        catch
        {
            return;
        }

        lock (EnforceLock)
        {
            PendingEnforceIds.Add(videoInternalId);
            _enforceTimer ??= new Timer(_ => _ = Task.Run(EnforcePendingItems),
                null, Timeout.InfiniteTimeSpan, Timeout.InfiniteTimeSpan);
            _enforceTimer.Change(TimeSpan.FromSeconds(3), Timeout.InfiniteTimeSpan);
        }
    }

    private static void EnforcePendingItems()
    {
        if (Interlocked.Exchange(ref _enforcingBusy, 1) == 1)
        {
            return;
        }

        try
        {
            List<long> batch;
            lock (EnforceLock)
            {
                batch = PendingEnforceIds.ToList();
                PendingEnforceIds.Clear();
                EnforcePersonCache.Clear();
            }

            var state = ActorNameMapping.Parse(Plugin.Instance?.Configuration?.ActorAliasMappings);
            if (state.Groups == null || state.Groups.Count == 0)
            {
                return;
            }

            var fixedCount = 0;
            foreach (var id in batch)
            {
                try
                {
                    if (_libraryManager.GetItemById(id) is Video video && EnforceVideoPeople(video, state))
                    {
                        fixedCount++;
                    }
                }
                catch (Exception exception)
                {
                    Log("演员命名归一处理失败 | item=" + id + " | " + exception.Message);
                }
            }

            if (fixedCount > 0)
            {
                try
                {
                    ActorApiService.ClearCache();
                    LibraryCacheService.ScheduleRefresh(TimeSpan.FromSeconds(2));
                }
                catch
                {
                }
                Log($"演员命名强制归一 | 本次修正 {fixedCount} 部影片的演员名称");
            }

            lock (EnforceLock)
            {
                if (PendingEnforceIds.Count > 0)
                {
                    _enforceTimer?.Change(TimeSpan.FromSeconds(1), Timeout.InfiniteTimeSpan);
                }
            }
        }
        catch (Exception exception)
        {
            Log("演员命名归一任务异常: " + exception.Message);
        }
        finally
        {
            Interlocked.Exchange(ref _enforcingBusy, 0);
        }
    }

    private static bool EnforceVideoPeople(Video video, ActorNameMapping.AliasState state)
    {
        var people = _libraryManager.GetItemPeople(video);
        if (people == null || people.Count == 0)
        {
            return false;
        }

        var updated = new List<PersonInfo>();
        var seenKeys = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var changed = false;

        foreach (var person in people)
        {
            if (person == null)
            {
                continue;
            }

            var resolved = ActorNameMapping.Resolve(Plugin.Instance?.Configuration, person.Name);
            var name = string.IsNullOrWhiteSpace(resolved) ? (person.Name ?? string.Empty).Trim() : resolved.Trim();
            if (name.Length == 0)
            {
                continue;
            }

            var dedupKey = name + "\u0001" + person.Type.ToString();
            if (!seenKeys.Add(dedupKey))
            {
                // 同部影片里两个不同旧名映射到同一个目标名时合并为一条，避免重复演员。
                changed = true;
                continue;
            }

            if (!string.Equals(person.Name, name, StringComparison.Ordinal))
            {
                changed = true;
                person.Name = name;
                var target = FindPersonByExactName(name);
                if (target != null)
                {
                    person.Id = target.InternalId;
                    person.Guid = target.Id;
                    person.ProviderIds = target.ProviderIds;
                }
                else
                {
                    person.Id = 0;
                    person.Guid = Guid.Empty;
                }
            }
            updated.Add(person);
        }

        if (!changed)
        {
            return false;
        }

        _libraryManager.UpdatePeople(video, updated, false);
        _libraryManager.UpdateItem(video, null, ItemUpdateType.MetadataEdit);
        return true;
    }

    private static Person FindPersonByExactName(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            return null;
        }
        if (EnforcePersonCache.TryGetValue(name, out var cached))
        {
            return cached;
        }

        Person found = null;
        try
        {
            var candidates = _libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "Person" },
                Name = name,
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            found = candidates.OfType<Person>()
                .FirstOrDefault(p => string.Equals(p.Name, name, StringComparison.OrdinalIgnoreCase));
        }
        catch
        {
        }

        EnforcePersonCache[name] = found!;
        return found;
    }
#endif

    private static void SaveResult(ActorMergeResult result)
    {
        try
        {
            var plugin = Plugin.Instance;
            if (plugin?.Configuration == null)
            {
                return;
            }

            plugin.Configuration.ActorMergeResult = JsonSerializer.Serialize(result, JsonOptions);
            Interlocked.Exchange(ref _writingState, 1);
            try
            {
                // 合并成功后把被合并的名字（及其映射表别名）永久记入目标名的别名组，今后刮削自动替换。
                if (result?.Ok == true && !string.IsNullOrWhiteSpace(result.KeepName) &&
                    !string.IsNullOrWhiteSpace(result.RemoveName) &&
                    !string.Equals(result.KeepName, result.RemoveName, StringComparison.Ordinal))
                {
                    try
                    {
                        List<string> extraAliases = null;
                        try
                        {
                            extraAliases = ActorMappingStore.Find(result.RemoveName)?.Names;
                        }
                        catch
                        {
                        }
                        var outcome = ActorNameMapping.Rename(plugin.Configuration, result.RemoveName,
                            result.KeepName, extraAliases);
                        plugin.Configuration.ActorAliasMappings = outcome.State != null
                            ? ActorNameMapping.Serialize(outcome.State)
                            : plugin.Configuration.ActorAliasMappings;
                    }
                    catch (Exception aliasException)
                    {
                        Log("写入演员合并别名映射失败: " + aliasException.Message);
                    }
                }

                plugin.UpdateConfiguration(plugin.Configuration);
            }
            finally
            {
                Interlocked.Exchange(ref _writingState, 0);
            }
#if __EMBY__
            if (result?.Ok == true)
            {
                try
                {
                    ActorApiService.ClearCache();
                    LibraryCacheService.ScheduleRefresh(TimeSpan.FromSeconds(1));
                }
                catch
                {
                }
            }
#endif
        }
        catch (Exception exception)
        {
            Log("保存演员合并结果失败: " + exception.Message);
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
