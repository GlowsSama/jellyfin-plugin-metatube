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
