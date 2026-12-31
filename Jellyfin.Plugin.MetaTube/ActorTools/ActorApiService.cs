#if __EMBY__
using System.Globalization;
using System.Net;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
using MediaBrowser.Controller.Net;
using MediaBrowser.Model.Entities;
using MediaBrowser.Model.Services;
using Jellyfin.Plugin.MetaTube.Configuration;
using Jellyfin.Plugin.MetaTube.SmartCollections;

namespace Jellyfin.Plugin.MetaTube.ActorTools;

[Route("/MetaTube/actors", "GET")]
public class GetActorListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string Search { get; set; }
    public string OnlyMissingImage { get; set; }
    public string ActressOnly { get; set; }
    public string Role { get; set; }
    public string StartIndex { get; set; }
    public string Limit { get; set; }
    public string Refresh { get; set; }
    public string ParentId { get; set; }
    public string Sort { get; set; }
}

[Route("/MetaTube/library/genres", "GET")]
public class GetLibraryGenreListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ParentId { get; set; }
    public string Refresh { get; set; }
}

[Route("/MetaTube/library/genres/sync", "POST")]
public class SyncLibraryGenresRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ParentId { get; set; }
    public string DryRun { get; set; }
}

[Route("/MetaTube/genres/suggest", "POST")]
public class SuggestGenreRequest : IReturn<object>
{
    public string Source { get; set; }
    public string[] Candidates { get; set; }
}

[Route("/MetaTube/smart-collections/suggest", "POST")]
public class SuggestSmartCollectionRequest : IReturn<object>
{
    public string Text { get; set; }
    public string Current { get; set; }
    public string UserId { get; set; }
}

[Route("/MetaTube/smart-collections/delete-collection", "POST")]
public class DeleteSmartCollectionCollectionRequest : IReturn<object>
{
    public string CollectionId { get; set; }
}

[Route("/MetaTube/openai/models", "POST")]
public class FetchOpenAiModelsRequest : IReturn<object>
{
    public string ApiUrl { get; set; }
    public string ApiKey { get; set; }
    public string ApiFormat { get; set; }
}

[Route("/MetaTube/openai/test", "POST")]
public class TestOpenAiRequest : IReturn<object>
{
    public string ApiUrl { get; set; }
    public string ApiKey { get; set; }
    public string Model { get; set; }
    public string ApiFormat { get; set; }
}

[Route("/MetaTube/library/meta-items", "GET")]
public class GetLibraryMetaItemsRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string Kind { get; set; }
    public string Value { get; set; }
    public string Values { get; set; }
    public string ParentId { get; set; }
    public string StartIndex { get; set; }
    public string Limit { get; set; }
}

[Route("/MetaTube/actors/genre-items", "GET")]
public class GetActorGenreItemsRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string PersonId { get; set; }
    public string ParentId { get; set; }
    public string Groups { get; set; }
    public string StartIndex { get; set; }
    public string Limit { get; set; }
}

[Route("/MetaTube/library/tags", "GET")]
public class GetLibraryTagListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ParentId { get; set; }
    public string Refresh { get; set; }
}

[Route("/MetaTube/library/cache/status", "GET")]
public class GetLibraryCacheStatusRequest : IReturn<object>
{
}

[Route("/MetaTube/library/cache/refresh", "POST")]
public class RefreshLibraryCacheRequest : IReturn<object>
{
    public string Sync { get; set; }
}

[Route("/MetaTube/persons", "GET")]
public class GetPersonListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ActressOnly { get; set; }
    public string Refresh { get; set; }
}

[Route("/MetaTube/actors/mapping", "GET")]
public class GetActorMappingRequest : IReturn<object>
{
    public string Name { get; set; }
}

[Route("/MetaTube/actors/mapping/refresh", "POST")]
public class RefreshActorMappingRequest : IReturn<object>
{
    public string Url { get; set; }
}

[Route("/MetaTube/actors/rename", "POST")]
public class RenameActorRequest : IReturn<object>
{
    public string PersonId { get; set; }
    public string NewName { get; set; }
}

[Route("/MetaTube/library/tabs", "GET")]
public class GetLibraryTabsRequest : IReturn<object>
{
    public string UserId { get; set; }
}

[Route("/MetaTube/actors/stills", "GET")]
public class GetActorStillsRequest : IReturn<object>
{
    public string Name { get; set; }
}

[Route("/MetaTube/actors/stills/image", "GET")]
public class GetActorStillImageRequest : IReturn<object>
{
    public string Url { get; set; }
}

[Route("/MetaTube/actors/aliases", "POST")]
public class UpdateActorAliasesRequest : IReturn<object>
{
    public string Canonical { get; set; }
    public string[] Aliases { get; set; }
}

internal sealed class ActorEntry
{
    public long Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Count { get; set; }
    public int Plays { get; set; }
    public bool HasImage { get; set; }
    public string ImageTag { get; set; } = string.Empty;
    public long Updated { get; set; }
    public int RoleFlags { get; set; }
    public int DirectorCount { get; set; }
    public int StaffCount { get; set; }
    public int AllCount { get; set; }
}

internal sealed class GenreEntry
{
    public long Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Count { get; set; }
}

public class ActorApiService : IService, IRequiresRequest
{
    private static readonly object CacheLock = new();
    private static readonly Dictionary<string, CacheEntry> IndexCache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly TimeSpan CacheDuration = TimeSpan.FromSeconds(90);

    private static readonly object GenreCacheLock = new();
    private static readonly Dictionary<string, GenreCacheEntry> GenreCache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly Dictionary<string, GenreCacheEntry> TagCache = new(StringComparer.OrdinalIgnoreCase);

    private static readonly object ActorGenreCacheLock = new();
    private static readonly Dictionary<string, ActorGenreCacheEntry> ActorGenreCache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly TimeSpan ActorGenreCacheDuration = TimeSpan.FromSeconds(90);

    private sealed class ActorGenreCacheEntry
    {
        public DateTime CreatedAtUtc;
        public List<ActorGenreWorkItem> Works;
        public List<ActorGenreCountItem> Genres;
    }

    private sealed class ActorGenreWorkItem
    {
        public long InternalId;
        public string Name;
        public DateTimeOffset? PremiereDate;
        public int? ProductionYear;
        public string TypeName;
        public string[] Genres;
    }

    private sealed class ActorGenreCountItem
    {
        public string Name;
        public int Count;
    }

    private sealed class CacheEntry
    {
        public DateTime CreatedAt;
        public List<ActorEntry> Actors;
    }

    private sealed class GenreCacheEntry
    {
        public DateTime CreatedAt;
        public List<GenreEntry> Genres;
    }

    public IRequest Request { get; set; }

    [AutoInjectProperty]
    public IHttpResultFactory ResultFactory { get; set; }

    private static readonly HttpClient StillHttp = new(new SocketsHttpHandler
    {
        ConnectTimeout = TimeSpan.FromSeconds(20),
        PooledConnectionLifetime = TimeSpan.FromMinutes(5)
    })
    {
        Timeout = TimeSpan.FromSeconds(45)
    };

    private static readonly HttpClient SuggestionHttp = new(new SocketsHttpHandler
    {
        ConnectTimeout = TimeSpan.FromSeconds(20),
        PooledConnectionLifetime = TimeSpan.FromMinutes(5)
    })
    {
        Timeout = TimeSpan.FromSeconds(90)
    };

    private static readonly string[] TrustedStillPathPrefixes =
    {
        "/li-peifeng/Jalbum/main/Content/",
        "/li-peifeng/Jalbum/master/Content/",
        "/li-peifeng/Jalbum/raw/main/Content/",
        "/li-peifeng/gfriends/main/Content/",
        "/gfriends/gfriends/master/Content/",
        "/gfriends/gfriends/main/Content/"
    };

    private static readonly HashSet<string> TrustedStillHosts = new(StringComparer.OrdinalIgnoreCase)
    {
        "raw.githubusercontent.com",
        "github.com"
    };

    private static void SyncMappingUrl()
    {
        try
        {
            var configured = Plugin.Instance?.Configuration?.ActorMappingUrl;
            if (!string.IsNullOrWhiteSpace(configured))
            {
                ActorMappingStore.SetConfiguredUrl(configured);
            }
        }
        catch
        {
        }
    }

    private User GetRequestUser()
    {
        try
        {
            var context = ActorRuntime.AuthorizationContext;
            if (context == null || Request == null)
            {
                return null;
            }
            return context.GetAuthorizationInfo(Request)?.User;
        }
        catch
        {
            return null;
        }
    }

    private static bool IsAdministrator(User user)
    {
        return user?.Policy?.IsAdministrator == true;
    }

    private object RequireAdmin(out User user)
    {
        user = GetRequestUser();
        if (user == null)
        {
            return new { error = "未登录或无法识别当前用户" };
        }
        if (!IsAdministrator(user))
        {
            return new { error = "需要管理员权限" };
        }
        return null;
    }

    private object RequireAuthenticated(out User user)
    {
        user = GetRequestUser();
        if (user == null)
        {
            return new { error = "未登录或无法识别当前用户" };
        }
        return null;
    }

    private object AuthorizeUserRead(string requestedUserId, out User user)
    {
        user = GetRequestUser();
        if (user == null)
        {
            return new { error = "未登录或无法识别当前用户" };
        }
        if (IsAdministrator(user))
        {
            return null;
        }
        var requested = (requestedUserId ?? string.Empty).Trim();
        if (requested.Length == 0)
        {
            return new { error = "缺少用户标识" };
        }
        var ownId = user.Id.ToString("D");
        var ownN = user.Id.ToString("N");
        if (!string.Equals(requested, ownId, StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(requested, ownN, StringComparison.OrdinalIgnoreCase))
        {
            return new { error = "无权访问其他用户数据" };
        }
        return null;
    }

    private object AuthorizeAdminRequest()
    {
        return RequireAdmin(out _);
    }

    private static bool ParseBoolParam(string value, bool fallback = false)
    {
        if (string.IsNullOrWhiteSpace(value)) { return fallback; }
        if (bool.TryParse(value.Trim(), out var parsed)) { return parsed; }
        var text = value.Trim().ToLowerInvariant();
        if (text == "1" || text == "yes" || text == "on") { return true; }
        if (text == "0" || text == "no" || text == "off") { return false; }
        return fallback;
    }

    private static int ParseIntParam(string value, int fallback, int min = 0, int max = 10000)
    {
        if (string.IsNullOrWhiteSpace(value)) { return fallback; }
        if (!int.TryParse(value.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out var parsed))
        {
            return fallback;
        }
        if (parsed < min) { return min; }
        if (parsed > max) { return max; }
        return parsed;
    }

    public object Get(GetActorListRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            SyncMappingUrl();
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            var userId = request?.UserId ?? string.Empty;
            Guid userGuid;
            var user = Guid.TryParse(userId, out userGuid) ? userManager.GetUserById(userGuid) : null;

            var parentId = request?.ParentId ?? string.Empty;
            var cacheKey = LibraryCacheService.CacheKey(userId, parentId);
            var roleParam = (request?.Role ?? string.Empty).Trim().ToLowerInvariant();
            if (roleParam == "actress") { roleParam = "actor"; }
            var isRoleMode = roleParam == "all" || roleParam == "actress" || roleParam == "actor" ||
                             roleParam == "director" || roleParam == "staff";
            List<ActorEntry> actors;
            if (isRoleMode)
            {
                actors = LoadRoleFilteredActors(libraryManager, user, parentId, roleParam, ParseBoolParam(request?.Refresh));
            }
            else if (ParseBoolParam(request?.Refresh))
            {
                actors = BuildActorIndex(libraryManager, user, parentId);
                StoreCache(cacheKey, actors);
                if (LibraryCacheService.IsEnabled)
                {
                    LibraryCacheService.StoreActors(cacheKey, actors);
                }
            }
            else if (LibraryCacheService.IsEnabled &&
                     LibraryCacheService.TryGetActors(cacheKey, out var cachedActors))
            {
                actors = cachedActors;
            }
            else
            {
                actors = LoadCache(cacheKey);
                if (actors == null)
                {
                    actors = BuildActorIndex(libraryManager, user, parentId);
                    StoreCache(cacheKey, actors);
                    if (LibraryCacheService.IsEnabled)
                    {
                        LibraryCacheService.StoreActors(cacheKey, actors);
                    }
                }
            }

            IEnumerable<ActorEntry> filtered = actors;
            if (!isRoleMode && ParseBoolParam(request?.ActressOnly))
            {
                ActorMappingStore.EnsureLoaded();
                if (ActorMappingStore.IsLoaded)
                {
                    filtered = filtered.Where(a => ActorMappingStore.IsActress(a.Name));
                }
            }

            if (!string.IsNullOrWhiteSpace(request?.Search))
            {
                var keyword = request.Search.Trim();
                filtered = filtered.Where(a =>
                    a.Name.IndexOf(keyword, StringComparison.OrdinalIgnoreCase) >= 0);
            }

            if (ParseBoolParam(request?.OnlyMissingImage))
            {
                filtered = filtered.Where(a => !a.HasImage);
            }

            var nameComparer = StringComparer.Create(CultureInfo.GetCultureInfo("zh-CN"), false);
            var sort = (request?.Sort ?? "count").Trim().ToLowerInvariant();
            IEnumerable<ActorEntry> ordered;
            if (sort == "name")
            {
                ordered = filtered.OrderBy(a => a.Name, nameComparer);
            }
            else if (sort == "plays")
            {
                ordered = filtered
                    .OrderByDescending(a => a.Plays)
                    .ThenByDescending(a => a.Count)
                    .ThenBy(a => a.Name, nameComparer);
            }
            else if (sort == "random")
            {
                ordered = filtered.OrderBy(_ => Random.Shared.Next());
            }
            else if (sort == "recent" || sort == "updated")
            {
                ordered = filtered
                    .OrderByDescending(a => a.Updated > 0 ? a.Updated : ParseLong(a.ImageTag))
                    .ThenByDescending(a => a.Count)
                    .ThenBy(a => a.Name, nameComparer);
            }
            else
            {
                ordered = filtered
                    .OrderByDescending(a => a.Count)
                    .ThenBy(a => a.Name, nameComparer);
            }

            var list = ordered.ToList();

            var limit = ParseIntParam(request?.Limit, 48, 1, 500);
            var start = ParseIntParam(request?.StartIndex, 0, 0, int.MaxValue);
            var page = list.Skip(start).Take(limit).Select(a => new
            {
                id = a.Id.ToString(CultureInfo.InvariantCulture),
                name = a.Name,
                count = a.Count,
                plays = a.Plays,
                hasImage = a.HasImage,
                imageTag = a.ImageTag
            }).ToList();

            return new
            {
                total = list.Count,
                totalAll = actors.Count,
                role = isRoleMode ? roleParam : (ParseBoolParam(request?.ActressOnly) ? "actress" : "actorOnly"),
                startIndex = start,
                items = page
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取演员列表失败: " + exception);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    public object Get(GetPersonListRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            SyncMappingUrl();
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            var userId = request?.UserId ?? string.Empty;
            Guid userGuid;
            var user = Guid.TryParse(userId, out userGuid) ? userManager.GetUserById(userGuid) : null;

            List<ActorEntry> actors;
            if (ParseBoolParam(request?.Refresh))
            {
                actors = BuildActorIndex(libraryManager, user, string.Empty);
                StoreCache(userId, actors);
            }
            else
            {
                actors = LoadCache(userId) ?? BuildActorIndex(libraryManager, user, string.Empty);
                StoreCache(userId, actors);
            }

            var scopedNames = new HashSet<string>(actors.Select(a => a.Name), StringComparer.OrdinalIgnoreCase);
            var countByName = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
            foreach (var actor in actors)
            {
                countByName[actor.Name] = actor.Count;
            }

            var actressOnly = ParseBoolParam(request?.ActressOnly);
            if (actressOnly)
            {
                ActorMappingStore.EnsureLoaded();
            }

            try
            {
                ActorMappingStore.EnsureLoaded();
            }
            catch
            {
            }

            var mappingEnabled = actressOnly && ActorMappingStore.IsLoaded;
            var persons = (libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "Person" },
                Recursive = true
            }) ?? Array.Empty<BaseItem>()).ToList();

            var result = new List<object>();
            foreach (var personItem in persons)
            {
                var name = (personItem.Name ?? string.Empty).Trim();
                if (name.Length == 0 || !scopedNames.Contains(name))
                {
                    continue;
                }

                var lookupEntry = ActorMappingStore.IsLoaded ? ActorMappingStore.Find(name) : null;
                var mappingEntry = mappingEnabled ? lookupEntry : null;
                if (mappingEnabled && mappingEntry == null)
                {
                    continue;
                }

                countByName.TryGetValue(name, out var works);
                var hasImage = false;
                try
                {
                    hasImage = personItem.HasImage(ImageType.Primary, 0);
                }
                catch
                {
                }

                result.Add(new
                {
                    id = personItem.InternalId.ToString(CultureInfo.InvariantCulture),
                    name,
                    count = works,
                    hasImage,
                    mappingName = mappingEntry?.Canonical ?? string.Empty,
                    mappingJp = mappingEntry?.Jp ?? string.Empty,
                    mappingNames = lookupEntry?.Names ?? new List<string>(),
                    overviewAliases = ParseOverviewAliases(personItem.Overview)
                });
            }

            return new
            {
                total = result.Count,
                items = result
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取演员条目失败: " + exception);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    public object Post(RefreshActorMappingRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var url = string.IsNullOrWhiteSpace(request?.Url)
                ? Plugin.Instance?.Configuration?.ActorMappingUrl
                : request.Url;
            var result = ActorMappingStore.RefreshSync(url);
            if (result.Ok)
            {
                ClearCache();
            }

            return new
            {
                ok = result.Ok,
                count = result.Count,
                url = result.Url,
                message = TrimForMessage(result.Message)
            };
        }
        catch (Exception exception)
        {
            return new { ok = false, message = TrimForMessage(exception.Message) };
        }
    }

    public object Get(GetActorMappingRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            SyncMappingUrl();
            var name = request?.Name ?? string.Empty;
            var entry = ActorMappingStore.Find(name);
            if (entry == null)
            {
                return new { found = false };
            }

            return new
            {
                found = true,
                zhCn = entry.ZhCn,
                zhTw = entry.ZhTw,
                jp = entry.Jp,
                canonical = entry.Canonical,
                names = entry.Names,
                bio = entry.Bio,
                tmdbId = entry.TmdbId,
                pageId = entry.PageId
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("查询演员映射失败: " + exception.Message);
            return new { found = false, error = TrimForMessage(exception.Message) };
        }
    }

    public object Post(RenameActorRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            if (libraryManager == null || request == null)
            {
                return new { ok = false, message = "请求无效" };
            }

            var newName = (request.NewName ?? string.Empty).Trim();
            if (newName.Length == 0)
            {
                return new { ok = false, message = "名称不能为空" };
            }

            if (!long.TryParse(request.PersonId, NumberStyles.Integer, CultureInfo.InvariantCulture,
                    out var personInternalId))
            {
                return new { ok = false, message = "无效的演员 ID" };
            }

            var person = libraryManager.GetItemById(personInternalId) as Person;
            if (person == null)
            {
                return new { ok = false, message = "未找到演员" };
            }

            var oldName = person.Name ?? string.Empty;
            var updatedItems = 0;
            if (!string.Equals(oldName, newName, StringComparison.Ordinal))
            {
                var items = libraryManager.GetItemList(new InternalItemsQuery
                {
                    PersonIds = new[] { person.InternalId },
                    Recursive = true
                }) ?? Array.Empty<BaseItem>();

                foreach (var item in items)
                {
                    try
                    {
                        var people = libraryManager.GetItemPeople(item);
                        if (people == null || people.Count == 0)
                        {
                            continue;
                        }

                        var changed = false;
                        foreach (var entry in people)
                        {
                            if (entry.Id == person.InternalId || string.Equals(entry.Name, oldName,
                                    StringComparison.OrdinalIgnoreCase))
                            {
                                if (!string.Equals(entry.Name, newName, StringComparison.Ordinal))
                                {
                                    entry.Name = newName;
                                    changed = true;
                                }
                            }
                        }

                        if (!changed)
                        {
                            continue;
                        }

                        libraryManager.UpdatePeople(item, people, false);
                        libraryManager.UpdateItem(item, null, ItemUpdateType.MetadataEdit);
                        updatedItems++;
                    }
                    catch (Exception exception)
                    {
                        ActorRuntime.WriteLog("更新演员名称失败 | " + item.Name + " | " + exception.Message);
                    }
                }

                person.Name = newName;
                libraryManager.UpdateItem(person, null, ItemUpdateType.MetadataEdit);
            }

            var configuration = Plugin.Instance?.Configuration;
            var extraAliases = new List<string>();
            try
            {
                var mappingEntry = ActorMappingStore.Find(oldName) ?? ActorMappingStore.Find(newName);
                if (mappingEntry?.Names != null)
                {
                    extraAliases.AddRange(mappingEntry.Names);
                }
            }
            catch
            {
            }

            var outcome = ActorNameMapping.Rename(configuration, oldName, newName, extraAliases);
            SaveConfiguration();

            ClearCache();
            LibraryCacheService.ScheduleRefresh(TimeSpan.FromSeconds(1));
            ActorRuntime.WriteLog($"演员改名 | {oldName} → {newName} | 更新影片={updatedItems}");

            return new
            {
                ok = true,
                name = newName,
                oldName,
                updatedItems,
                aliases = outcome?.Group?.Aliases ?? new List<string>(),
                canonical = outcome?.Group?.Name ?? newName
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("演员改名失败: " + exception);
            return new { ok = false, message = TrimForMessage(exception.Message) };
        }
    }

    public object Post(UpdateActorAliasesRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var configuration = Plugin.Instance?.Configuration;
            if (configuration == null || request == null || string.IsNullOrWhiteSpace(request.Canonical))
            {
                return new { ok = false, message = "请求无效" };
            }

            var state = ActorNameMapping.Parse(configuration.ActorAliasMappings);
            var canonical = request.Canonical.Trim();
            var group = ActorNameMapping.FindGroup(state, canonical);
            if (group == null)
            {
                group = new ActorNameMapping.AliasGroup { Name = canonical };
                state.Groups.Add(group);
            }

            group.Name = canonical;
            group.Aliases = (request.Aliases ?? Array.Empty<string>())
                .Select(alias => (alias ?? string.Empty).Trim())
                .Where(alias => alias.Length > 0 && !ActorNameMapping.Matches(alias, canonical))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();

            configuration.ActorAliasMappings = ActorNameMapping.Serialize(state);
            SaveConfiguration();
            return new { ok = true, canonical = group.Name, aliases = group.Aliases };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("保存演员别名失败: " + exception);
            return new { ok = false, message = TrimForMessage(exception.Message) };
        }
    }

    private static uint StableHash(string value)
    {
        unchecked
        {
            uint hash = 2166136261;
            foreach (var ch in value ?? string.Empty)
            {
                hash ^= ch;
                hash *= 16777619;
            }
            return hash;
        }
    }

    private static long ParseLong(string value)
    {
        return long.TryParse(value, out var result) ? result : 0;
    }

    private static long GetItemUpdatedUnix(BaseItem item)
    {
        try
        {
            if (item == null)
            {
                return 0;
            }
#if __EMBY__
            var modified = item.DateModified.UtcDateTime;
            var created = item.DateCreated.UtcDateTime;
#else
            var modified = item.DateModified;
            var created = item.DateCreated;
#endif
            var value = modified != default ? modified : created;
            if (value == default)
            {
                return 0;
            }
            return new DateTimeOffset(DateTime.SpecifyKind(value, DateTimeKind.Utc)).ToUnixTimeSeconds();
        }
        catch
        {
            return 0;
        }
    }

    private static readonly object RoleCacheLock = new();
    private static readonly Dictionary<string, CacheEntry> RoleIndexCache = new(StringComparer.OrdinalIgnoreCase);

    private static List<ActorEntry> LoadRoleFilteredActors(ILibraryManager libraryManager, User user,
        string parentId, string role, bool refresh)
    {
        var baseKey = LibraryCacheService.CacheKey(user?.Id.ToString("N") ?? "", parentId);
        var key = baseKey + "|role";
        List<ActorEntry> allEntries = null;
        lock (RoleCacheLock)
        {
            if (!refresh && RoleIndexCache.TryGetValue(key, out var cached) &&
                DateTime.UtcNow - cached.CreatedAt < CacheDuration)
            {
                allEntries = cached.Actors;
            }
        }

        if (allEntries == null && !refresh && LibraryCacheService.IsEnabled &&
            LibraryCacheService.TryGetRoleActors(baseKey, out var cachedRoleActors))
        {
            allEntries = cachedRoleActors;
            lock (RoleCacheLock)
            {
                RoleIndexCache[key] = new CacheEntry { CreatedAt = DateTime.UtcNow, Actors = allEntries };
            }
        }

        if (allEntries == null)
        {
            allEntries = BuildRoleIndex(libraryManager, user, parentId);
            lock (RoleCacheLock)
            {
                RoleIndexCache[key] = new CacheEntry { CreatedAt = DateTime.UtcNow, Actors = allEntries };
            }
        }

        try
        {
            ActorMappingStore.EnsureLoaded();
        }
        catch
        {
        }

        var result = new List<ActorEntry>(allEntries.Count);
        foreach (var entry in allEntries)
        {
            var flags = entry.RoleFlags;
            var isActor = (flags & 2) != 0;
            var count = entry.Count;
            switch (role)
            {
                case "all":
                    count = entry.AllCount > 0 ? entry.AllCount : entry.Count;
                    break;
                case "actor":
                case "actress":
                    if (!isActor) { continue; }
                    break;
                case "director":
                    if ((flags & 4) == 0) { continue; }
                    count = entry.DirectorCount;
                    break;
                case "staff":
                    if ((flags & 8) == 0) { continue; }
                    count = entry.StaffCount;
                    break;
            }

            result.Add(new ActorEntry
            {
                Id = entry.Id,
                Name = entry.Name,
                Count = count,
                Plays = entry.Plays,
                HasImage = entry.HasImage,
                ImageTag = entry.ImageTag,
                Updated = entry.Updated
            });
        }

        return result;
    }

    // 角色位标志：2=演员(Actor/GuestStar/SupportingActor)，4=导演(Director)，8=其他职员(制片/编剧/配乐等)。
    private static List<ActorEntry> BuildRoleIndex(ILibraryManager libraryManager, User user, string parentId)
    {
        var map = new Dictionary<string, ActorEntry>(StringComparer.OrdinalIgnoreCase);
        var started = DateTime.UtcNow;
        var allItems = (libraryManager.GetItemList(new InternalItemsQuery
        {
            MediaTypes = new[] { MediaType.Video },
            Recursive = true,
            IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
        }) ?? Array.Empty<BaseItem>()).ToList();
        var scopedItems = FilterScopedItems(libraryManager, user, parentId, allItems);
        var userDataManager = ActorRuntime.UserDataManager;

        foreach (var item in scopedItems)
        {
            try
            {
                var plays = 0;
                if (user != null && userDataManager != null)
                {
                    try
                    {
                        var userData = userDataManager.GetUserData(user, item);
                        if (userData != null)
                        {
                            plays = Convert.ToInt32(userData.PlayCount);
                        }
                    }
                    catch
                    {
                    }
                }

                var people = libraryManager.GetItemPeople(item);
                if (people == null || people.Count == 0)
                {
                    continue;
                }

                var itemFlagsByName = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                foreach (var person in people)
                {
                    if (person == null) { continue; }
                    var name = (person.Name ?? string.Empty).Trim();
                    if (name.Length == 0) { continue; }
                    var typeName = person.Type.ToString();
                    int flag;
                    if (typeName == "Actor" || typeName == "GuestStar" || typeName == "SupportingActor")
                    {
                        flag = 2;
                    }
                    else if (typeName == "Director")
                    {
                        flag = 4;
                    }
                    else if (typeName == "None" || typeName.Length == 0)
                    {
                        continue;
                    }
                    else
                    {
                        flag = 8;
                    }

                    itemFlagsByName.TryGetValue(name, out var prev);
                    itemFlagsByName[name] = prev | flag;
                }

                var itemUpdated = GetItemUpdatedUnix(item);
                foreach (var pair in itemFlagsByName)
                {
                    if (!map.TryGetValue(pair.Key, out var entry))
                    {
                        entry = new ActorEntry { Name = pair.Key };
                        map[pair.Key] = entry;
                    }

                    var flags = pair.Value;
                    entry.RoleFlags |= flags;
                    if ((flags & 2) != 0) { entry.Count++; }
                    if ((flags & 4) != 0) { entry.DirectorCount++; }
                    if ((flags & 8) != 0) { entry.StaffCount++; }
                    entry.AllCount++;
                    entry.Plays += plays;
                    if (itemUpdated > entry.Updated) { entry.Updated = itemUpdated; }
                }
            }
            catch
            {
            }
        }

        var personByName = new Dictionary<string, BaseItem>(StringComparer.OrdinalIgnoreCase);
        try
        {
            var personItems = libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "Person" },
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            foreach (var personItem in personItems)
            {
                var personName = (personItem.Name ?? string.Empty).Trim();
                if (personName.Length > 0 && !personByName.ContainsKey(personName))
                {
                    personByName[personName] = personItem;
                }
            }
        }
        catch
        {
        }

        var result = new List<ActorEntry>();
        foreach (var entry in map.Values)
        {
            if (!personByName.TryGetValue(entry.Name, out var personItem)) { continue; }
            var id = personItem.InternalId;
            if (id <= 0) { continue; }
            entry.Id = id;
            try
            {
                entry.HasImage = personItem.HasImage(ImageType.Primary, 0);
                var imageInfo = personItem.GetImageInfo(ImageType.Primary, 0);
                if (imageInfo != null)
                {
                    entry.ImageTag = imageInfo.DateModified.ToUnixTimeSeconds().ToString(CultureInfo.InvariantCulture);
                }
            }
            catch
            {
                entry.HasImage = false;
            }

            result.Add(entry);
        }

        ActorRuntime.WriteLog("人物角色索引 | items=" + scopedItems.Count + " entries=" + result.Count +
                              " ms=" + (int)(DateTime.UtcNow - started).TotalMilliseconds);
        return result;
    }

    private static List<ActorEntry> BuildActorIndex(ILibraryManager libraryManager, User user, string parentId)
    {
        var actorMap = new Dictionary<string, ActorEntry>(StringComparer.OrdinalIgnoreCase);

        var started = DateTime.UtcNow;
        var allItems = (libraryManager.GetItemList(new InternalItemsQuery
        {
            MediaTypes = new[] { MediaType.Video },
            Recursive = true,
            IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
        }) ?? Array.Empty<BaseItem>()).ToList();
        ActorRuntime.WriteLog("演员索引 | allItems=" + allItems.Count + " ms=" + (int)(DateTime.UtcNow - started).TotalMilliseconds);

        var scopedItems = FilterScopedItems(libraryManager, user, parentId, allItems);
        var userDataManager = ActorRuntime.UserDataManager;
        var scanned = 0;
        foreach (var item in scopedItems)
        {
            try
            {
                scanned++;
                var itemUpdated = GetItemUpdatedUnix(item);
                var plays = 0;
                if (user != null && userDataManager != null)
                {
                    try
                    {
                        var userData = userDataManager.GetUserData(user, item);
                        if (userData != null)
                        {
                            plays = Convert.ToInt32(userData.PlayCount);
                        }
                    }
                    catch
                    {
                    }
                }

                var people = libraryManager.GetItemPeople(item);
                if (people == null || people.Count == 0)
                {
                    continue;
                }

                var seenNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                foreach (var person in people)
                {
                    if (person == null)
                    {
                        continue;
                    }

                    if (person.Type != PersonType.Actor && person.Type != PersonType.GuestStar)
                    {
                        continue;
                    }

                    var name = (person?.Name ?? string.Empty).Trim();
                    if (name.Length == 0 || !seenNames.Add(name))
                    {
                        continue;
                    }

                    if (!actorMap.TryGetValue(name, out var entry))
                    {
                        entry = new ActorEntry { Name = name };
                        actorMap[name] = entry;
                    }

                    entry.Count++;
                    entry.Plays += plays;
                    if (itemUpdated > entry.Updated)
                    {
                        entry.Updated = itemUpdated;
                    }
                }
            }
            catch (Exception exception)
            {
                if (actorMap.Count == 0)
                {
                    ActorRuntime.WriteLog("演员索引 | item error: " + exception.Message);
                }
            }
        }

        // 头像与 Person ID（Emby 4.8 影片 People 只按姓名关联 Person 实体）。
        var personByName = new Dictionary<string, BaseItem>(StringComparer.OrdinalIgnoreCase);
        try
        {
            var personItems = libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "Person" },
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            foreach (var personItem in personItems)
            {
                var personName = (personItem.Name ?? string.Empty).Trim();
                if (personName.Length > 0 && !personByName.ContainsKey(personName))
                {
                    personByName[personName] = personItem;
                }
            }
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("读取演员头像信息失败: " + exception.Message);
        }

        var actors = new List<ActorEntry>();
        foreach (var entry in actorMap.Values)
        {
            if (personByName.TryGetValue(entry.Name, out var personItem))
            {
                entry.Id = personItem.InternalId;
                try
                {
                    entry.HasImage = personItem.HasImage(ImageType.Primary, 0);
                    var imageInfo = personItem.GetImageInfo(ImageType.Primary, 0);
                    if (imageInfo != null)
                    {
                        entry.ImageTag = imageInfo.DateModified.ToUnixTimeSeconds()
                            .ToString(CultureInfo.InvariantCulture);
                    }
                }
                catch
                {
                    entry.HasImage = false;
                }
            }

            if (entry.Id > 0)
            {
                actors.Add(entry);
            }
        }

        ActorRuntime.WriteLog("演员索引 | scanned=" + scanned + " actors=" + actors.Count +
                              " ms=" + (int)(DateTime.UtcNow - started).TotalMilliseconds);
        return actors;
    }

    public object Get(GetLibraryTabsRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            Guid userGuid;
            var user = Guid.TryParse(request?.UserId ?? string.Empty, out userGuid)
                ? userManager.GetUserById(userGuid)
                : null;
            if (user == null)
            {
                return new { error = "user not found" };
            }

            var configuration = Plugin.Instance?.Configuration;
            var includeActorTab = ResolveUserBool(configuration, request?.UserId, "EnableLibraryActorTab",
                configuration != null && configuration.EnableLibraryActorTab);
            var folders = GetVisibleLibraryFolders(libraryManager, user);
            var libraries = new List<object>();
            var allTabs = new List<string>();
            var seenTabs = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (var folder in folders)
            {
                if (folder == null)
                {
                    continue;
                }
                var collectionType = (folder as CollectionFolder)?.CollectionType ?? string.Empty;
                List<string> subviews = null;
                try
                {
                    var query = new InternalItemsQuery
                    {
                        User = user,
                        Parent = folder,
                        Recursive = true
                    };
#if __EMBY49__
                    subviews = libraryManager.GetSubviews(query, collectionType, System.Threading.CancellationToken.None);
#else
                    subviews = libraryManager.GetSubviews(query, collectionType);
#endif
                }
                catch (Exception exception)
                {
                    ActorRuntime.WriteLog("读取媒体库标签页失败: " + folder.Name + " | " + exception.Message);
                }
                var tabs = BuildLibraryTabs(collectionType, subviews, includeActorTab);
                foreach (var tab in tabs)
                {
                    if (seenTabs.Add(tab))
                    {
                        allTabs.Add(tab);
                    }
                }
                libraries.Add(new
                {
                    id = folder.Id.ToString("N"),
                    internalId = folder.InternalId.ToString(CultureInfo.InvariantCulture),
                    name = folder.Name,
                    collectionType,
                    subviews = subviews ?? new List<string>(),
                    tabs
                });
            }
            return new { libraries, tabs = allTabs };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("读取媒体库标签页异常: " + exception.Message);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    private static List<string> BuildLibraryTabs(string collectionType, List<string> subviews, bool includeActorTab)
    {
        var ct = (collectionType ?? string.Empty).Trim().ToLowerInvariant();
        var set = new HashSet<string>(
            (subviews ?? new List<string>()).Select(x => (x ?? string.Empty).Trim().ToLowerInvariant()),
            StringComparer.OrdinalIgnoreCase);
        var tabs = new List<string>();

        if (ct == "tvshows")
        {
            tabs.Add("节目");
            tabs.Add("推荐");
            tabs.Add("预告片");
            tabs.Add("收藏夹");
            if (set.Contains("collections")) { tabs.Add("合集"); }
            if (includeActorTab) { tabs.Add("演员"); }
            if (set.Contains("genres")) { tabs.Add("流派"); }
            if (set.Contains("tags")) { tabs.Add("标签"); }
            if (set.Contains("studios")) { tabs.Add("网络"); }
            tabs.Add("集");
            tabs.Add("文件夹");
            return tabs;
        }

        if (ct == "movies")
        {
            tabs.Add("影片");
            tabs.Add("推荐");
            tabs.Add("预告片");
            if (set.Contains("collections")) { tabs.Add("合集"); }
            if (includeActorTab) { tabs.Add("演员"); }
            if (set.Contains("genres")) { tabs.Add("流派"); }
            if (set.Contains("tags")) { tabs.Add("标签"); }
            tabs.Add("收藏夹");
            tabs.Add("文件夹");
            return tabs;
        }

        // 通用 CollectionFolder：按 Emby 的 Subviews 映射常见标签。
        var labelMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            { "series", "节目" },
            { "movies", "视频" },
            { "videos", "视频" },
            { "suggestions", "推荐" },
            { "upcoming", "预告" },
            { "trailers", "预告片" },
            { "photos", "照片" },
            { "albumartists", "专辑艺术家" },
            { "artists", "艺术家" },
            { "playlists", "播放列表" },
            { "collections", "合集" },
            { "genres", "流派" },
            { "tags", "标签" },
            { "favorites", "收藏夹" },
            { "studios", "网络" },
            { "episodes", "集" },
            { "folders", "文件夹" }
        };
        foreach (var key in set)
        {
            if (labelMap.TryGetValue(key, out var label) && !tabs.Contains(label))
            {
                tabs.Add(label);
            }
        }
        if (!tabs.Contains("文件夹"))
        {
            tabs.Add("文件夹");
        }
        if (includeActorTab)
        {
            var index = tabs.IndexOf("流派");
            if (index < 0) { index = tabs.IndexOf("文件夹"); }
            if (index < 0) { tabs.Add("演员"); } else { tabs.Insert(index, "演员"); }
        }
        return tabs;
    }

    public object Get(GetLibraryGenreListRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            var userId = request?.UserId ?? string.Empty;
            Guid userGuid;
            var user = Guid.TryParse(userId, out userGuid) ? userManager.GetUserById(userGuid) : null;
            if (user == null)
            {
                return new { error = "invalid user" };
            }
            var parentId = request?.ParentId ?? string.Empty;
            var cacheKey = LibraryCacheService.CacheKey(userId, parentId);

            List<GenreEntry> genres;
            if (!ParseBoolParam(request?.Refresh) && LibraryCacheService.IsEnabled &&
                LibraryCacheService.TryGetGenres(cacheKey, out var cachedGenres))
            {
                genres = cachedGenres;
            }
            else
            {
                lock (GenreCacheLock)
                {
                    GenreCacheEntry cached;
                    if (!ParseBoolParam(request?.Refresh) && GenreCache.TryGetValue(cacheKey, out cached) &&
                        DateTime.UtcNow - cached.CreatedAt < CacheDuration)
                    {
                        genres = cached.Genres;
                    }
                    else
                    {
                        genres = BuildGenreIndex(libraryManager, user, parentId);
                        GenreCache[cacheKey] = new GenreCacheEntry { CreatedAt = DateTime.UtcNow, Genres = genres };
                        if (LibraryCacheService.IsEnabled)
                        {
                            LibraryCacheService.StoreGenres(cacheKey, genres);
                        }
                    }
                }
            }

            var collectionType = string.Empty;
            if (!string.IsNullOrWhiteSpace(parentId))
            {
                var cleanPid = parentId.Replace("-", string.Empty, StringComparison.OrdinalIgnoreCase);
                foreach (var folder in GetVisibleLibraryFolders(libraryManager, user) ?? new List<BaseItem>())
                {
                    if (folder == null) { continue; }
                    if (folder.InternalId.ToString(CultureInfo.InvariantCulture) == parentId ||
                        folder.Id.ToString("N") == cleanPid)
                    {
                        collectionType = (folder as CollectionFolder)?.CollectionType ?? string.Empty;
                        break;
                    }
                }
            }

            return new
            {
                total = genres.Count,
                collectionType,
                items = genres.Select(g => new
                {
                    id = g.Id.ToString(CultureInfo.InvariantCulture),
                    name = g.Name,
                    count = g.Count
                }).ToList()
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取流派列表失败: " + exception);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    private static List<GenreEntry> BuildGenreIndex(ILibraryManager libraryManager, User user, string parentId)
    {
        var scopedItems = QueryScopedVideoAndSeries(libraryManager, user, parentId);

        var genreItems = (libraryManager.GetItemList(new InternalItemsQuery
        {
            IncludeItemTypes = new[] { "Genre" },
            Recursive = true
        }) ?? Array.Empty<BaseItem>()).ToList();
        var genreIds = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        foreach (var genreItem in genreItems)
        {
            var genreName = (genreItem.Name ?? string.Empty).Trim();
            if (genreName.Length > 0 && !genreIds.ContainsKey(genreName))
            {
                genreIds[genreName] = genreItem.InternalId;
            }
        }

        var map = new Dictionary<string, GenreEntry>(StringComparer.OrdinalIgnoreCase);
        foreach (var item in scopedItems)
        {
            if (item.Genres == null)
            {
                continue;
            }

            foreach (var rawGenre in item.Genres)
            {
                var name = (rawGenre ?? string.Empty).Trim();
                if (name.Length == 0)
                {
                    continue;
                }

                GenreEntry entry;
                if (!map.TryGetValue(name, out entry))
                {
                    entry = new GenreEntry { Name = name };
                    long genreId;
                    if (genreIds.TryGetValue(name, out genreId))
                    {
                        entry.Id = genreId;
                    }
                    map[name] = entry;
                }

                entry.Count++;
            }
        }

        return map.Values
            .OrderByDescending(g => g.Count)
            .ThenBy(g => g.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public object Get(GetLibraryMetaItemsRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            Guid userGuid;
            var user = Guid.TryParse(request?.UserId, out userGuid) ? userManager.GetUserById(userGuid) : null;
            if (user == null)
            {
                return new { error = "invalid user" };
            }

            var value = (request?.Value ?? string.Empty).Trim();
            var kind = string.Equals(request?.Kind, "studio", StringComparison.OrdinalIgnoreCase)
                ? "studio"
                : (string.Equals(request?.Kind, "genre", StringComparison.OrdinalIgnoreCase) ? "genre" : "tag");
            var values = new List<string>();
            if (value.Length > 0) { values.Add(value); }
            if (!string.IsNullOrWhiteSpace(request?.Values))
            {
                foreach (var part in request.Values.Split(new[] { '\n' }, StringSplitOptions.RemoveEmptyEntries))
                {
                    var trimmed = part.Trim();
                    if (trimmed.Length > 0 && !values.Any(v => string.Equals(v, trimmed, StringComparison.OrdinalIgnoreCase)))
                    {
                        values.Add(trimmed);
                    }
                }
            }
            if (values.Count == 0)
            {
                return new { title = value, kind = kind, total = 0, startIndex = 0, items = Array.Empty<object>() };
            }

            // 不传 User：Emby 带 User 的 GetItemList 会合并同名条目，导致同名不同 ID 的剧集丢失；
            // 可见库范围交给 FilterScopedItems 统一按用户权限过滤。
            var videoItems = libraryManager.GetItemList(new InternalItemsQuery
            {
                MediaTypes = new[] { MediaType.Video },
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            var seriesItems = libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "Series" },
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            var allItems = videoItems.Concat(seriesItems).Where(item => item != null).ToList();

            if (!string.IsNullOrWhiteSpace(request.ParentId))
            {
                allItems = FilterScopedItems(libraryManager, user, request.ParentId, allItems);
            }

            var matched = new List<BaseItem>();
            var seen = new HashSet<long>();
            foreach (var item in allItems)
            {
                if (item == null || !seen.Add(item.InternalId))
                {
                    continue;
                }

                var names = kind == "studio" ? item.Studios : (kind == "genre" ? item.Genres : item.Tags);
                if (names == null)
                {
                    continue;
                }

                var hit = names.Any(n => values.Any(v => string.Equals((n ?? string.Empty).Trim(), v, StringComparison.OrdinalIgnoreCase)));
                if (hit)
                {
                    matched.Add(item);
                }
            }

            var ordered = matched
                .OrderBy(item => item.Name ?? string.Empty, StringComparer.CurrentCultureIgnoreCase)
                .ToList();
            var start = ParseIntParam(request?.StartIndex, 0, 0, int.MaxValue);
            var limit = ParseIntParam(request?.Limit, 120, 1, 500);
            if (limit <= 0 || limit > 500)
            {
                return new { error = "invalid limit: must be between 1 and 500" };
            }

            var page = ordered.Skip(start).Take(limit).Select(item => new
            {
                id = item.InternalId.ToString(CultureInfo.InvariantCulture),
                name = item.Name ?? string.Empty,
                year = item.ProductionYear,
                type = item.GetType().Name
            }).ToList<object>();

            var title = value;
            if (title.Length == 0 && values.Count > 0)
            {
                title = values.Count <= 3 ? string.Join(" / ", values) : string.Join(" / ", values.Take(3)) + " 等";
            }

            return new
            {
                title = title,
                kind = kind,
                total = ordered.Count,
                startIndex = start,
                items = page
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取片商/标签影片失败: " + exception.Message);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    public object Get(GetActorGenreItemsRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            Guid userGuid;
            var targetUser = Guid.TryParse(request?.UserId, out userGuid) ? userManager.GetUserById(userGuid) : null;
            if (targetUser == null)
            {
                return new { error = "invalid user" };
            }

            var rawGroups = request?.Groups ?? string.Empty;
            if (rawGroups.Length > 8192)
            {
                return new { error = "Groups 参数过长（最多 8192 字符）" };
            }

            var groups = new List<List<string>>();
            foreach (var rawGroup in rawGroups.Split(new[] { '\n' }, StringSplitOptions.RemoveEmptyEntries))
            {
                if (groups.Count >= 20)
                {
                    break;
                }
                var candidates = new List<string>();
                foreach (var rawCandidate in rawGroup.Split(new[] { '|' }, StringSplitOptions.RemoveEmptyEntries))
                {
                    var candidate = rawCandidate.Trim();
                    if (candidate.Length > 0 && !candidates.Contains(candidate, StringComparer.OrdinalIgnoreCase))
                    {
                        candidates.Add(candidate);
                        if (candidates.Count >= 50)
                        {
                            break;
                        }
                    }
                }
                if (candidates.Count > 0)
                {
                    groups.Add(candidates);
                }
            }

            var personIdText = (request?.PersonId ?? string.Empty).Trim();
            Person person = null;
            if (long.TryParse(personIdText, NumberStyles.Integer, CultureInfo.InvariantCulture, out var personInternalId))
            {
                person = libraryManager.GetItemById(personInternalId) as Person;
            }
            else if (Guid.TryParse(personIdText, out var personGuid))
            {
                var persons = libraryManager.GetItemList(new InternalItemsQuery
                {
                    IncludeItemTypes = new[] { "Person" },
                    Recursive = true
                }) ?? Array.Empty<BaseItem>();
                person = persons.OfType<Person>().FirstOrDefault(p => p.Id == personGuid);
            }
            if (person == null)
            {
                return new { error = "person not found" };
            }

            var parentId = (request?.ParentId ?? string.Empty).Trim();
            var cacheKey = targetUser.Id.ToString("N") + "|" +
                           person.InternalId.ToString(CultureInfo.InvariantCulture) + "|" + parentId;

            List<ActorGenreWorkItem> works = null;
            List<ActorGenreCountItem> genreCounts = null;
            lock (ActorGenreCacheLock)
            {
                if (ActorGenreCache.TryGetValue(cacheKey, out var cached) &&
                    DateTime.UtcNow - cached.CreatedAtUtc < ActorGenreCacheDuration)
                {
                    works = cached.Works;
                    genreCounts = cached.Genres;
                }
            }

            if (works == null || genreCounts == null)
            {
                var rawItems = libraryManager.GetItemList(new InternalItemsQuery
                {
                    PersonIds = new[] { person.InternalId },
                    MediaTypes = new[] { MediaType.Video },
                    Recursive = true,
                    IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
                }) ?? Array.Empty<BaseItem>();

                var deduped = rawItems.Where(item => item != null)
                    .GroupBy(item => item.InternalId)
                    .Select(g => g.First())
                    .ToList();
                var scoped = FilterScopedItems(libraryManager, targetUser, request?.ParentId, deduped);

                works = scoped.Where(item => item != null).Select(item => new ActorGenreWorkItem
                {
                    InternalId = item.InternalId,
                    Name = item.Name ?? string.Empty,
                    PremiereDate = item.PremiereDate,
                    ProductionYear = item.ProductionYear,
                    TypeName = item.GetType().Name,
                    Genres = item.Genres ?? Array.Empty<string>()
                }).ToList();

                var countMap = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                var displayNames = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                foreach (var work in works)
                {
                    var seenGenres = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                    foreach (var rawGenre in work.Genres)
                    {
                        var genreName = (rawGenre ?? string.Empty).Trim();
                        if (genreName.Length == 0 || !seenGenres.Add(genreName))
                        {
                            continue;
                        }
                        if (!displayNames.ContainsKey(genreName))
                        {
                            displayNames[genreName] = genreName;
                        }
                        countMap[genreName] = countMap.TryGetValue(genreName, out var c) ? c + 1 : 1;
                    }
                }
                genreCounts = countMap
                    .Select(kv => new ActorGenreCountItem { Name = displayNames[kv.Key], Count = kv.Value })
                    .OrderByDescending(g => g.Count)
                    .ThenBy(g => g.Name, StringComparer.OrdinalIgnoreCase)
                    .Take(200)
                    .ToList();

                lock (ActorGenreCacheLock)
                {
                    var now = DateTime.UtcNow;
                    foreach (var expiredKey in ActorGenreCache
                        .Where(kv => now - kv.Value.CreatedAtUtc >= ActorGenreCacheDuration)
                        .Select(kv => kv.Key)
                        .ToList())
                    {
                        ActorGenreCache.Remove(expiredKey);
                    }
                    while (ActorGenreCache.Count >= 128 && ActorGenreCache.Count > 0)
                    {
                        var oldestKey = ActorGenreCache.OrderBy(kv => kv.Value.CreatedAtUtc).First().Key;
                        ActorGenreCache.Remove(oldestKey);
                    }
                    ActorGenreCache[cacheKey] = new ActorGenreCacheEntry
                    {
                        CreatedAtUtc = now,
                        Works = works,
                        Genres = genreCounts
                    };
                }
            }

            var matched = works.Where(work =>
            {
                if (groups.Count == 0)
                {
                    return true;
                }
                var itemGenres = work.Genres ?? Array.Empty<string>();
                return groups.All(group => itemGenres.Any(g =>
                {
                    var trimmed = (g ?? string.Empty).Trim();
                    return trimmed.Length > 0 && group.Any(candidate => string.Equals(trimmed, candidate, StringComparison.OrdinalIgnoreCase));
                }));
            }).ToList();

            var ordered = matched
                .OrderByDescending(item => item.PremiereDate ?? DateTimeOffset.MinValue)
                .ThenBy(item => item.Name ?? string.Empty, StringComparer.CurrentCultureIgnoreCase)
                .ToList();

            var start = ParseIntParam(request?.StartIndex, 0, 0, int.MaxValue);
            var limit = ParseIntParam(request?.Limit, 60, 1, 120);
            var page = ordered.Skip(start).Take(limit).Select(item => new
            {
                id = item.InternalId.ToString(CultureInfo.InvariantCulture),
                name = item.Name ?? string.Empty,
                year = item.ProductionYear,
                type = item.TypeName
            }).ToList<object>();

            return new
            {
                personId = person.InternalId.ToString(CultureInfo.InvariantCulture),
                name = person.Name ?? string.Empty,
                totalWorks = works.Count,
                genres = genreCounts.Select(g => new { name = g.Name, count = g.Count }).ToList(),
                total = ordered.Count,
                startIndex = start,
                items = page
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取演员流派作品失败: " + exception);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    public object Get(GetLibraryTagListRequest request)
    {
        try
        {
            var authError = AuthorizeUserRead(request?.UserId, out _);
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            var userManager = ActorRuntime.UserManager;
            if (libraryManager == null || userManager == null)
            {
                return new { error = "actor runtime not ready" };
            }

            var userId = request?.UserId ?? string.Empty;
            Guid userGuid;
            var user = Guid.TryParse(userId, out userGuid) ? userManager.GetUserById(userGuid) : null;
            if (user == null)
            {
                return new { error = "invalid user" };
            }
            var parentId = request?.ParentId ?? string.Empty;
            var cacheKey = LibraryCacheService.CacheKey(userId, parentId);

            List<GenreEntry> tags;
            if (!ParseBoolParam(request?.Refresh) && LibraryCacheService.IsEnabled &&
                LibraryCacheService.TryGetTags(cacheKey, out var cachedTags))
            {
                tags = cachedTags;
            }
            else
            {
                lock (GenreCacheLock)
                {
                    GenreCacheEntry cached;
                    if (!ParseBoolParam(request?.Refresh) && TagCache.TryGetValue(cacheKey, out cached) &&
                        DateTime.UtcNow - cached.CreatedAt < CacheDuration)
                    {
                        tags = cached.Genres;
                    }
                    else
                    {
                        tags = BuildTagIndex(libraryManager, user, parentId);
                        TagCache[cacheKey] = new GenreCacheEntry { CreatedAt = DateTime.UtcNow, Genres = tags };
                        if (LibraryCacheService.IsEnabled)
                        {
                            LibraryCacheService.StoreTags(cacheKey, tags);
                        }
                    }
                }
            }

            return new
            {
                total = tags.Count,
                items = tags.Select(g => new
                {
                    id = g.Id.ToString(CultureInfo.InvariantCulture),
                    name = g.Name,
                    count = g.Count
                }).ToList()
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取标签列表失败: " + exception);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    private static List<GenreEntry> BuildTagIndex(ILibraryManager libraryManager, User user, string parentId)
    {
        var scopedItems = QueryScopedVideoAndSeries(libraryManager, user, parentId);

        var tagItems = (libraryManager.GetItemList(new InternalItemsQuery
        {
            IncludeItemTypes = new[] { "Tag" },
            Recursive = true
        }) ?? Array.Empty<BaseItem>()).ToList();
        var tagIds = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        foreach (var tagItem in tagItems)
        {
            var tagName = (tagItem.Name ?? string.Empty).Trim();
            if (tagName.Length > 0 && !tagIds.ContainsKey(tagName))
            {
                tagIds[tagName] = tagItem.InternalId;
            }
        }

        var map = new Dictionary<string, GenreEntry>(StringComparer.OrdinalIgnoreCase);
        foreach (var item in scopedItems)
        {
            if (item.Tags == null)
            {
                continue;
            }

            foreach (var rawTag in item.Tags)
            {
                var name = (rawTag ?? string.Empty).Trim();
                if (name.Length == 0)
                {
                    continue;
                }

                GenreEntry entry;
                if (!map.TryGetValue(name, out entry))
                {
                    entry = new GenreEntry { Name = name };
                    long tagId;
                    if (tagIds.TryGetValue(name, out tagId))
                    {
                        entry.Id = tagId;
                    }
                    map[name] = entry;
                }

                entry.Count++;
            }
        }

        return map.Values
            .OrderByDescending(g => g.Count)
            .ThenBy(g => g.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    private static List<BaseItem> QueryScopedVideoAndSeries(ILibraryManager libraryManager, User user, string parentId)
    {
        var videoItems = (libraryManager.GetItemList(new InternalItemsQuery
        {
            MediaTypes = new[] { MediaType.Video },
            Recursive = true,
            IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
        }) ?? Array.Empty<BaseItem>()).ToList();
        var seriesItems = (libraryManager.GetItemList(new InternalItemsQuery
        {
            IncludeItemTypes = new[] { "Series" },
            Recursive = true
        }) ?? Array.Empty<BaseItem>()).ToList();
        var combined = videoItems.Concat(seriesItems).Where(item => item != null)
            .GroupBy(item => item.InternalId).Select(g => g.First()).ToList();
        return FilterScopedItems(libraryManager, user, parentId, combined);
    }

    private static List<BaseItem> FilterScopedItems(ILibraryManager libraryManager, User user, string parentId,
        List<BaseItem> allItems)
    {
        if (user == null)
        {
            return new List<BaseItem>();
        }

        var allowedFolders = GetVisibleLibraryFolders(libraryManager, user);
        if (allowedFolders == null || allowedFolders.Count == 0)
        {
            return new List<BaseItem>();
        }

        var allowedIds = new HashSet<long>(allowedFolders.Select(folder => folder.InternalId));
        long libraryId = 0;
        if (!string.IsNullOrWhiteSpace(parentId))
        {
            if (!long.TryParse(parentId, NumberStyles.Integer, CultureInfo.InvariantCulture, out libraryId))
            {
                var cleanPid = parentId.Replace("-", string.Empty, StringComparison.OrdinalIgnoreCase).Trim();
                foreach (var folder in allowedFolders)
                {
                    if (folder != null &&
                        string.Equals(folder.Id.ToString("N"), cleanPid, StringComparison.OrdinalIgnoreCase))
                    {
                        libraryId = folder.InternalId;
                        break;
                    }
                }
            }
        }

        var result = new List<BaseItem>();
        foreach (var item in allItems)
        {
            try
            {
                if (allowedIds.Count > 0 || libraryId > 0)
                {
                    var folders = libraryManager.GetCollectionFolders(item);
                    if (allowedIds.Count > 0 &&
                        (folders == null || !folders.Any(folder => allowedIds.Contains(folder.InternalId))))
                    {
                        continue;
                    }

                    if (libraryId > 0 && (folders == null || !folders.Any(folder => folder.InternalId == libraryId)))
                    {
                        continue;
                    }
                }

                result.Add(item);
            }
            catch (Exception exception)
            {
                ActorRuntime.WriteLog("过滤媒体库条目失败 | " + (item?.Name ?? "?") + " | " + exception.Message);
            }
        }

        return result;
    }

    internal static List<BaseItem> GetVisibleLibraryFolders(ILibraryManager libraryManager, User user)
    {
        if (user == null || user.Policy == null)
        {
            return new List<BaseItem>();
        }

        var root = libraryManager.GetUserRootFolder();
        var folders = root.GetChildren(new InternalItemsQuery { IsFolder = true })?.ToList() ?? new List<BaseItem>();
        ActorRuntime.WriteLog($"演员索引 | rootChildren={folders.Count} | user={user?.Name} | allFolders={user?.Policy?.EnableAllFolders} | enabled={(user?.Policy?.EnabledFolders == null ? 0 : user.Policy.EnabledFolders.Length)}");
        if (folders.Count == 0)
        {
            var allFolders = libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "CollectionFolder" },
                Recursive = true
            })?.ToList() ?? new List<BaseItem>();
            ActorRuntime.WriteLog("演员索引 | fallback CollectionFolder=" + allFolders.Count + " [" + string.Join(", ", allFolders.Select(f => f.Name + ":" + f.Id.ToString("N") + ":" + f.InternalId)) + "]");
            if (allFolders.Count > 0)
            {
                folders = allFolders;
            }
            else
            {
                return folders;
            }
        }

        if (user.Policy.EnableAllFolders)
        {
            return folders;
        }

        var enabled = new HashSet<string>(
            (user.Policy.EnabledFolders ?? Array.Empty<string>())
            .Select(id => (id ?? string.Empty).Replace("-", string.Empty))
            .Where(id => id.Length > 0),
            StringComparer.OrdinalIgnoreCase);

        return folders
            .Where(folder => enabled.Contains(folder.Id.ToString("N")))
            .ToList();
    }

    private static List<ActorEntry> LoadCache(string key)
    {
        lock (CacheLock)
        {
            if (IndexCache.TryGetValue(key ?? string.Empty, out var entry) &&
                DateTime.UtcNow - entry.CreatedAt < CacheDuration)
            {
                return entry.Actors;
            }
        }

        return null;
    }

    private static void StoreCache(string key, List<ActorEntry> actors)
    {
        lock (CacheLock)
        {
            IndexCache[key ?? string.Empty] = new CacheEntry { CreatedAt = DateTime.UtcNow, Actors = actors };
        }
    }

    internal static void ClearCache()
    {
        lock (CacheLock)
        {
            IndexCache.Clear();
        }

        lock (RoleCacheLock)
        {
            RoleIndexCache.Clear();
        }

        lock (GenreCacheLock)
        {
            GenreCache.Clear();
            TagCache.Clear();
        }

        try
        {
            LibraryCacheService.InvalidateGenresAndTags();
        }
        catch
        {
        }
    }

    public async Task<object> Get(GetActorStillsRequest request)
    {
        try
        {
            var authError = RequireAuthenticated(out _);
            if (authError != null) { return authError; }
            var name = (request?.Name ?? string.Empty).Trim();
            if (name.Length == 0)
            {
                return new { images = Array.Empty<string>(), source = "none", matchedName = string.Empty };
            }

            var config = Plugin.Instance?.Configuration;
            var avdbBase = (config?.AvdbApiBaseUrl ?? string.Empty).Trim().TrimEnd('/');
            var avdbKey = (config?.AvdbApiKey ?? string.Empty).Trim();
            if (avdbBase.Length > 0 && avdbKey.Length > 0)
            {
                var avdb = await FetchAvdbActorStillsAsync(avdbBase, avdbKey, name).ConfigureAwait(false);
                if (avdb != null && avdb.Value.Images.Count > 0)
                {
                    return new
                    {
                        source = "avdb",
                        matchedName = avdb.Value.MatchedName,
                        images = avdb.Value.Images.Select(ToStillProxyPath).ToList()
                    };
                }
            }

            var fallback = await FetchMetaTubeActorStillsAsync(name).ConfigureAwait(false);
            if (fallback != null && fallback.Value.Images.Count > 0)
            {
                return new
                {
                    source = "metatube",
                    matchedName = fallback.Value.MatchedName,
                    images = fallback.Value.Images.Select(ToStillProxyPath).ToList()
                };
            }

            return new { images = Array.Empty<string>(), source = "none", matchedName = string.Empty };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取演员写真失败: " + exception);
            return new { images = Array.Empty<string>(), source = "error", matchedName = string.Empty, error = TrimForMessage(exception.Message) };
        }
    }

    public async Task<object> Get(GetActorStillImageRequest request)
    {
        var imageAuthError = RequireAuthenticated(out _);
        if (imageAuthError != null) { return imageAuthError; }
        var url = (request?.Url ?? string.Empty).Trim();
        if (!IsTrustedStillUrl(url))
        {
            return new { error = "invalid image url" };
        }

        try
        {
            using var httpRequest = new HttpRequestMessage(HttpMethod.Get, url);
            httpRequest.Headers.TryAddWithoutValidation("User-Agent", $"MetaTube/{Plugin.Instance?.Version}");
            using var response = await StillHttp.SendAsync(httpRequest, HttpCompletionOption.ResponseHeadersRead)
                .ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                return new { error = "HTTP " + (int)response.StatusCode };
            }

            var contentType = response.Content.Headers.ContentType?.MediaType ?? string.Empty;
            if (!contentType.StartsWith("image/", StringComparison.OrdinalIgnoreCase))
            {
                return new { error = "invalid image content type" };
            }
            using var stream = await response.Content.ReadAsStreamAsync().ConfigureAwait(false);
            using var buffer = new MemoryStream();
            var chunk = new byte[8192];
            var total = 0;
            const int maxStillBytes = 8 * 1024 * 1024;
            while (total < maxStillBytes)
            {
                var toRead = Math.Min(chunk.Length, maxStillBytes - total);
                var read = await stream.ReadAsync(chunk, 0, toRead).ConfigureAwait(false);
                if (read <= 0)
                {
                    break;
                }
                buffer.Write(chunk, 0, read);
                total += read;
            }
            var bytes = buffer.ToArray();
            if (bytes.Length == 0)
            {
                return new { error = "empty image" };
            }
            if (ResultFactory == null)
            {
                return new { error = "image result factory unavailable" };
            }

            var headers = new Dictionary<string, string>
            {
                ["Cache-Control"] = "public, max-age=86400"
            };
            return ResultFactory.GetResult(Request, bytes, contentType, headers);
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("代理演员写真失败: " + exception.Message);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    private static async Task<(string MatchedName, List<string> Images)?> FetchAvdbActorStillsAsync(
        string baseUrl, string apiKey, string name)
    {
        var names = new List<string>();
        void AddName(string value)
        {
            value = (value ?? string.Empty).Trim();
            if (value.Length == 0)
                return;
            if (!names.Any(existing => string.Equals(existing, value, StringComparison.OrdinalIgnoreCase)))
                names.Add(value);
        }

        AddName(name);
        try
        {
            var mapping = ActorMappingStore.Find(name);
            if (mapping != null)
            {
                AddName(mapping.Canonical);
                foreach (var alias in mapping.Names ?? new List<string>())
                {
                    AddName(alias);
                }
            }
        }
        catch
        {
        }

        var url = baseUrl + "/api/v1/actors/jalbum/photos?names=" +
                  Uri.EscapeDataString(string.Join(",", names.Take(8)));
        try
        {
            using var request = new HttpRequestMessage(HttpMethod.Get, url);
            request.Headers.TryAddWithoutValidation("X-API-Key", apiKey);
            request.Headers.TryAddWithoutValidation("Accept", "application/json");
            request.Headers.TryAddWithoutValidation("User-Agent", $"MetaTube/{Plugin.Instance?.Version}");
            using var response = await StillHttp.SendAsync(request).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                ActorRuntime.WriteLog("AVDB 演员写真请求失败 | " + name + " | HTTP " + (int)response.StatusCode);
                return null;
            }

            using var doc = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync().ConfigureAwait(false))
                .ConfigureAwait(false);
            var root = doc.RootElement;
            if (root.TryGetProperty("code", out var code) && code.ValueKind == JsonValueKind.Number && code.GetInt32() != 0)
            {
                return null;
            }

            if (!root.TryGetProperty("data", out var data) || data.ValueKind != JsonValueKind.Object)
            {
                return null;
            }

            var matchedName = data.TryGetProperty("matchedName", out var matched) && matched.ValueKind == JsonValueKind.String
                ? matched.GetString() ?? string.Empty
                : string.Empty;
            var images = new List<string>();
            if (data.TryGetProperty("images", out var imagesElement) && imagesElement.ValueKind == JsonValueKind.Array)
            {
                foreach (var item in imagesElement.EnumerateArray())
                {
                    if (item.ValueKind != JsonValueKind.String)
                        continue;
                    var imageUrl = (item.GetString() ?? string.Empty).Trim();
                    if (IsTrustedStillUrl(imageUrl) && !images.Contains(imageUrl, StringComparer.OrdinalIgnoreCase))
                    {
                        images.Add(imageUrl);
                    }
                }
            }

            return images.Count > 0 ? (matchedName, images) : null;
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("AVDB 演员写真请求异常 | " + name + " | " + exception.Message);
            return null;
        }
    }

    private static async Task<(string MatchedName, List<string> Images)?> FetchMetaTubeActorStillsAsync(string name)
    {
        try
        {
            var results = await ApiClient.SearchActorAsync(name, CancellationToken.None).ConfigureAwait(false);
            if (results == null || results.Count == 0)
            {
                return null;
            }

            var normalized = name.Trim().ToLowerInvariant();
            var ordered = results
                .Where(result => result != null &&
                                 !string.IsNullOrWhiteSpace(result.Provider) &&
                                 !string.IsNullOrWhiteSpace(result.Id))
                .OrderByDescending(result =>
                    string.Equals((result.Name ?? string.Empty).Trim().ToLowerInvariant(), normalized,
                        StringComparison.Ordinal))
                .Take(8)
                .ToList();
            foreach (var result in ordered)
            {
                var images = new List<string>();
                if (result.Images != null)
                {
                    foreach (var image in result.Images)
                    {
                        var imageUrl = (image ?? string.Empty).Trim();
                        if (IsTrustedStillUrl(imageUrl) && !images.Contains(imageUrl, StringComparer.OrdinalIgnoreCase))
                        {
                            images.Add(imageUrl);
                        }
                    }
                }

                if (images.Count == 0)
                {
                    try
                    {
                        var info = await ApiClient.GetActorInfoAsync(result.Provider, result.Id, true, CancellationToken.None)
                            .ConfigureAwait(false);
                        if (info?.Images != null)
                        {
                            foreach (var image in info.Images)
                            {
                                var imageUrl = (image ?? string.Empty).Trim();
                                if (IsTrustedStillUrl(imageUrl) &&
                                    !images.Contains(imageUrl, StringComparer.OrdinalIgnoreCase))
                                {
                                    images.Add(imageUrl);
                                }
                            }
                        }
                    }
                    catch
                    {
                    }
                }

                if (images.Count > 0)
                {
                    return (result.Name ?? name, images);
                }
            }
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("MetaTube 演员写真兜底失败 | " + name + " | " + exception.Message);
        }

        return null;
    }

    private static string ToStillProxyPath(string originalUrl)
    {
        return "MetaTube/actors/stills/image?url=" + Uri.EscapeDataString(originalUrl);
    }

    private static bool IsTrustedStillUrl(string url)
    {
        if (string.IsNullOrWhiteSpace(url))
        {
            return false;
        }
        var trimmed = url.Trim();
        if (trimmed.IndexOf('\\') >= 0 ||
            trimmed.IndexOf("%5c", StringComparison.OrdinalIgnoreCase) >= 0)
        {
            return false;
        }
        if (!Uri.TryCreate(trimmed, UriKind.Absolute, out var uri) ||
            !string.Equals(uri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase) ||
            !string.IsNullOrEmpty(uri.UserInfo) ||
            !TrustedStillHosts.Contains(uri.Host))
        {
            return false;
        }
        var path = uri.AbsolutePath ?? string.Empty;
        string decoded;
        try
        {
            decoded = Uri.UnescapeDataString(path);
        }
        catch
        {
            return false;
        }
        if (decoded.IndexOf("..", StringComparison.Ordinal) >= 0 ||
            decoded.IndexOf('\\') >= 0 ||
            decoded.IndexOf("%2e", StringComparison.OrdinalIgnoreCase) >= 0 ||
            decoded.IndexOf("%2f", StringComparison.OrdinalIgnoreCase) >= 0 ||
            decoded.IndexOf("%5c", StringComparison.OrdinalIgnoreCase) >= 0 ||
            path.IndexOf("%2e", StringComparison.OrdinalIgnoreCase) >= 0 ||
            path.IndexOf("%2f", StringComparison.OrdinalIgnoreCase) >= 0 ||
            path.IndexOf("%5c", StringComparison.OrdinalIgnoreCase) >= 0)
        {
            return false;
        }
        var host = uri.Host;
        var pathPrefix = "/" + (uri.AbsolutePath ?? string.Empty).TrimStart('/');
        if (string.Equals(host, "github.com", StringComparison.OrdinalIgnoreCase))
        {
            return pathPrefix.StartsWith("/li-peifeng/Jalbum/raw/main/Content/", StringComparison.OrdinalIgnoreCase) &&
                   pathPrefix.Length > "/li-peifeng/Jalbum/raw/main/Content/".Length;
        }
        return TrustedStillPathPrefixes
            .Where(prefix => !prefix.StartsWith("/li-peifeng/Jalbum/raw/", StringComparison.OrdinalIgnoreCase))
            .Any(prefix => pathPrefix.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) &&
                           pathPrefix.Length > prefix.Length);
    }

    public object Get(GetLibraryCacheStatusRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            return LibraryCacheService.GetStatus();
        }
        catch (Exception exception)
        {
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    public object Post(RefreshLibraryCacheRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            if (ParseBoolParam(request?.Sync))
            {
                LibraryCacheService.RefreshSync();
            }
            else
            {
                LibraryCacheService.RequestRefresh();
            }

            return LibraryCacheService.GetStatus();
        }
        catch (Exception exception)
        {
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    public async Task<object> Post(SuggestGenreRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var source = (request?.Source ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(source))
            {
                return new { error = "缺少流派原文" };
            }
            if (source.Length > 120)
            {
                return new { error = "来源流派原文过长" };
            }

            var candidates = (request?.Candidates ?? Array.Empty<string>())
                .Where(c => !string.IsNullOrWhiteSpace(c))
                .Select(c => c.Trim())
                .Where(c => c.Length > 0 && c.Length <= 40)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Take(400)
                .ToList();
            if (candidates.Count == 0)
            {
                return new { error = "缺少内置流派候选" };
            }

            var call = await RequestOpenAiChatAsync(
                BuildGenreSuggestionPrompt(candidates),
                "来源流派原文：" + source,
                1600).ConfigureAwait(false);
            if (!call.Ok)
            {
                return new { error = call.Error };
            }

            var jsonText = ExtractJsonObject(call.Content);
            JsonDocument resultDocument;
            try
            {
                resultDocument = JsonDocument.Parse(jsonText);
            }
            catch (JsonException)
            {
                return new { error = "AI 返回的建议格式无法解析" };
            }

            using (resultDocument)
            {
                var root = resultDocument.RootElement;
                var actionRaw = ReadJsonString(root, "action").Trim().ToLowerInvariant();
                var tag = ReadJsonString(root, "tag").Trim();
                var reason = ReadJsonString(root, "reason").Trim();
                if (reason.Length > 120)
                {
                    reason = reason.Substring(0, 120);
                }

                string action;
                if (actionRaw == "merge" || actionRaw == "内置" || actionRaw == "合并" || actionRaw.Contains("合并"))
                {
                    action = "merge";
                }
                else if (actionRaw == "custom" || actionRaw == "自定义" || actionRaw == "new" || actionRaw.Contains("自定义"))
                {
                    action = "custom";
                }
                else if (actionRaw == "discard" || actionRaw == "drop" || actionRaw == "抛弃" || actionRaw == "忽略" || actionRaw.Contains("抛弃") || actionRaw.Contains("忽略"))
                {
                    action = "discard";
                }
                else if (string.IsNullOrWhiteSpace(tag))
                {
                    action = "discard";
                }
                else if (candidates.Any(c => string.Equals(c, tag, StringComparison.OrdinalIgnoreCase)))
                {
                    action = "merge";
                }
                else
                {
                    action = "custom";
                }

                if (action == "merge")
                {
                    var match = candidates.FirstOrDefault(c => string.Equals(c, tag, StringComparison.Ordinal))
                        ?? candidates.FirstOrDefault(c => string.Equals(c, tag, StringComparison.OrdinalIgnoreCase));
                    if (match == null)
                    {
                        return new { error = "AI 建议的流派不在内置词表中：" + TrimForMessage(tag) };
                    }
                    tag = match;
                }
                else if (action == "custom")
                {
                    tag = CleanAiGenreTag(tag);
                    if (string.IsNullOrWhiteSpace(tag))
                    {
                        return new { error = "AI 返回的自定义流派无效" };
                    }
                    var match = candidates.FirstOrDefault(c => string.Equals(c, tag, StringComparison.OrdinalIgnoreCase));
                    if (match != null)
                    {
                        action = "merge";
                        tag = match;
                    }
                }
                else
                {
                    tag = string.Empty;
                }

                return new
                {
                    source,
                    action,
                    tag,
                    reason
                };
            }
        }
        catch (Exception exception)
        {
            return new { error = "AI 建议失败：" + TrimForMessage(exception.Message) };
        }
    }

    public async Task<object> Post(SuggestSmartCollectionRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var text = (request?.Text ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(text))
            {
                return new { error = "请先输入自然语言描述" };
            }
            if (text.Length > 1000)
            {
                return new { error = "描述过长，请精简到 1000 字以内" };
            }
            var snapshot = GetSmartLibrarySnapshot(request?.UserId, out var snapshotError);
            if (snapshot == null)
            {
                return new { error = snapshotError };
            }
            var current = (request?.Current ?? string.Empty).Trim();
            if (current.Length > 20000)
            {
                current = current.Substring(0, 20000);
            }
            var userPrompt = "本地媒体库数据（必须参考；规则中只能使用这里真实存在的流派/演员/片商值；默认不要使用 tags/标签）：\n" +
                BuildSmartLibraryContext(snapshot, text) +
                "\n\n用户要求：" + text;
            if (!string.IsNullOrWhiteSpace(current))
            {
                userPrompt += "\n\n当前规则（若用户要求修改、追加或删除，请基于它返回完整的新规则；若只是描述新规则可忽略）：\n" + current;
            }

            var call = await RequestOpenAiChatAsync(
                BuildSmartCollectionPrompt(),
                userPrompt,
                1800).ConfigureAwait(false);
            if (!call.Ok)
            {
                return new { error = call.Error };
            }

            var jsonText = ExtractJsonObject(call.Content);
            JsonDocument resultDocument;
            try
            {
                resultDocument = JsonDocument.Parse(jsonText);
            }
            catch (JsonException)
            {
                return new { error = "AI 返回的规则格式无法解析" };
            }

            using (resultDocument)
            {
                var root = resultDocument.RootElement;
                if (root.ValueKind != JsonValueKind.Object)
                {
                    return new { error = "AI 返回的规则格式无法解析" };
                }
                var name = ReadJsonString(root, "name").Trim();
                if (name.Length > 80)
                {
                    name = name.Substring(0, 80);
                }
                if (!TryGetJsonProperty(root, "rules", out var rulesElement))
                {
                    return new { error = "AI 未返回规则" };
                }
                var rulesError = string.Empty;
                var rules = NormalizeSmartRuleForOutput(rulesElement, 0, snapshot, ref rulesError);
                if (!string.IsNullOrEmpty(rulesError))
                {
                    return new { error = rulesError };
                }
                if (rules == null)
                {
                    return new { error = "AI 未生成有效规则" };
                }
                var wantsTags = HasPositiveTerm(text, SmartTagsPattern);
                if (!wantsTags)
                {
                    rules = StripSmartRuleField(rules, "tags") as Dictionary<string, object>;
                    if (rules == null)
                    {
                        return new { error = "AI 生成的规则只包含标签条件，请重试" };
                    }
                }

                var wantsMovie = HasPositiveTerm(text, SmartMoviePattern);
                var wantsSeries = HasPositiveTerm(text, SmartSeriesPattern);
                var wantsEpisode = HasPositiveTerm(text, SmartEpisodePattern);
                var bothMovieSeriesNegated = HasNegatedTerm(text, SmartMoviePattern) && HasNegatedTerm(text, SmartSeriesPattern);
                if (bothMovieSeriesNegated)
                {
                    // 用户同时明确排除电影与剧集时，不再把句尾的「影片/视频」当作正向媒体类型。
                    wantsMovie = false;
                    wantsSeries = false;
                }
                if (!wantsMovie && !wantsSeries && !wantsEpisode)
                {
                    if (HasNegatedTerm(text, SmartSeriesPattern) && !HasNegatedTerm(text, SmartMoviePattern))
                    {
                        wantsMovie = true;
                    }
                    else if (HasNegatedTerm(text, SmartMoviePattern) && !HasNegatedTerm(text, SmartSeriesPattern))
                    {
                        wantsSeries = true;
                    }
                }
                var allowedTitleFields = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                if (wantsEpisode)
                {
                    allowedTitleFields.Add("episodeName");
                }
                if (wantsMovie || (!wantsSeries && !wantsEpisode))
                {
                    allowedTitleFields.Add("movieName");
                }
                if (wantsSeries || (!wantsMovie && !wantsEpisode))
                {
                    allowedTitleFields.Add("series");
                }
                var explicitTitleType = wantsMovie || wantsSeries || wantsEpisode;
                if (explicitTitleType || string.IsNullOrWhiteSpace(current))
                {
                    var removeFields = new[] { "movieName", "series", "episodeName" }
                        .Where(field => !allowedTitleFields.Contains(field))
                        .ToList();
                    if (removeFields.Count > 0)
                    {
                        rules = StripSmartRuleFields(rules, removeFields);
                        if (rules == null)
                        {
                            return new { error = "AI 生成的规则与标题类型不匹配，请重试" };
                        }
                    }
                }
                if (wantsMovie && !wantsSeries && !wantsEpisode && !SmartRuleOutputHasField(rules, "mediaType"))
                {
                    rules = EnsureMediaType(rules, "Movie");
                }
                else if (wantsSeries && !wantsMovie && !wantsEpisode && !SmartRuleOutputHasField(rules, "mediaType"))
                {
                    rules = EnsureMediaType(rules, "Series");
                }
                else if (!wantsMovie && !wantsSeries && !wantsEpisode && bothMovieSeriesNegated)
                {
                    rules = StripSmartRuleField(rules, "mediaType") as Dictionary<string, object>;
                    if (rules == null)
                    {
                        return new { error = "AI 生成的规则与媒体类型要求不匹配，请重试" };
                    }
                }

                var orderRaw = ReadJsonString(root, "orderBy").Trim();
                var orderBy = NormalizeSmartOrder(orderRaw);
                if (!string.IsNullOrWhiteSpace(orderRaw) && string.IsNullOrWhiteSpace(orderBy))
                {
                    return new { error = "AI 返回了无效排序：" + TrimForMessage(orderRaw) };
                }
                var shuffleRaw = ReadJsonString(root, "shufflePeriod").Trim();
                var shuffle = NormalizeSmartShuffle(shuffleRaw);
                if (!string.IsNullOrWhiteSpace(shuffleRaw) && string.IsNullOrWhiteSpace(shuffle))
                {
                    return new { error = "AI 返回了无效随机周期：" + TrimForMessage(shuffleRaw) };
                }

                bool? hasLimit = null;
                int? maxItems = null;
                if (TryGetJsonProperty(root, "hasLimit", out var hasLimitElement) &&
                    (hasLimitElement.ValueKind == JsonValueKind.True || hasLimitElement.ValueKind == JsonValueKind.False))
                {
                    hasLimit = hasLimitElement.GetBoolean();
                }
                if (TryGetJsonProperty(root, "maxItems", out var maxItemsElement) &&
                    maxItemsElement.ValueKind == JsonValueKind.Number && maxItemsElement.TryGetInt32(out var maxItemsValue))
                {
                    maxItems = Math.Clamp(maxItemsValue, 0, 100000);
                }
                if (hasLimit == true && (!maxItems.HasValue || maxItems.Value <= 0))
                {
                    maxItems = 20;
                }
                if (hasLimit == false)
                {
                    maxItems = 0;
                }

                return new
                {
                    name,
                    rules,
                    orderBy,
                    shufflePeriod = shuffle,
                    hasLimit,
                    maxItems,
                    libraryItemCount = snapshot.ItemCount,
                    libraryNote = BuildSmartLibraryNote(snapshot, text)
                };
            }
        }
        catch (Exception exception)
        {
            return new { error = "AI 生成规则失败：" + TrimForMessage(exception.Message) };
        }
    }

    public object Post(DeleteSmartCollectionCollectionRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var raw = (request?.CollectionId ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(raw))
            {
                return new { error = "缺少要删除的收藏 ID" };
            }
            var libraryManager = ActorRuntime.LibraryManager;
            if (libraryManager == null)
            {
                return new { error = "媒体库尚未就绪" };
            }
            if (!SmartCollectionEngine.WaitForSyncGate(TimeSpan.FromSeconds(15)))
            {
                return new { error = "智能收藏同步进行中，请稍后重试" };
            }
            try
            {
                if (!SmartCollectionEngine.IsManagedCollectionId(raw))
                {
                    return new { error = "只能删除智能收藏生成的合集" };
                }
#if __EMBY__
                if (!long.TryParse(raw, NumberStyles.Integer, CultureInfo.InvariantCulture, out var internalId))
                {
                    return new { error = "收藏 ID 格式无效" };
                }
                var boxSet = libraryManager.GetItemById(internalId) as BoxSet;
#else
                if (!Guid.TryParse(raw, out var internalId))
                {
                    return new { error = "收藏 ID 格式无效" };
                }
                var boxSet = libraryManager.GetItemById(internalId) as BoxSet;
#endif
                if (boxSet == null)
                {
                    return new { ok = true, deleted = false, notFound = true, message = "生成的收藏不存在或已删除" };
                }
                libraryManager.DeleteItem(boxSet, new DeleteOptions
                {
                    DeleteFileLocation = false,
                    DeleteFromExternalProvider = false
                });
                return new { ok = true, deleted = true, notFound = false, message = "已同步删除生成的收藏" };
            }
            finally
            {
                SmartCollectionEngine.ReleaseSyncGate();
            }
        }
        catch (Exception exception)
        {
            return new { error = "删除生成的收藏失败：" + TrimForMessage(exception.Message) };
        }
    }

    private const string OpenAiFormatChatCompletions = "ChatCompletions";
    private const string OpenAiFormatResponses = "Responses";
    private const string OpenAiFormatAnthropicMessages = "AnthropicMessages";

    private static string NormalizeOpenAiApiFormat(string format)
    {
        var value = (format ?? string.Empty).Trim();
        if (value.Equals("Responses", StringComparison.OrdinalIgnoreCase) ||
            value.Equals("Response", StringComparison.OrdinalIgnoreCase))
        {
            return OpenAiFormatResponses;
        }
        if (value.Equals("AnthropicMessages", StringComparison.OrdinalIgnoreCase) ||
            value.Equals("Anthropic", StringComparison.OrdinalIgnoreCase) ||
            value.Equals("Messages", StringComparison.OrdinalIgnoreCase) ||
            value.Equals("Anthropic_Messages", StringComparison.OrdinalIgnoreCase) ||
            value.Equals("Anthropic-Messages", StringComparison.OrdinalIgnoreCase))
        {
            return OpenAiFormatAnthropicMessages;
        }
        return OpenAiFormatChatCompletions;
    }

    private static string ResolveOpenAiApiFormat(string requestFormat)
    {
        var format = (requestFormat ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(format))
        {
            format = Plugin.Instance?.Configuration?.OpenAiApiFormat?.Trim() ?? string.Empty;
        }
        return NormalizeOpenAiApiFormat(format);
    }

    private static bool IsBlockedOpenAiHost(string host)
    {
        var value = (host ?? string.Empty).Trim().Trim('[', ']');
        if (value.Length == 0)
        {
            return true;
        }
        if (string.Equals(value, "localhost", StringComparison.OrdinalIgnoreCase) ||
            value.EndsWith(".localhost", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }
        if (!IPAddress.TryParse(value, out var address))
        {
            // 单标签主机名（不含点）通常是容器/内网短名，保留拦截；localhost 除外。
            return value.IndexOf('.') < 0 && value.IndexOf(':') < 0;
        }
        if (address.IsIPv4MappedToIPv6)
        {
            address = address.MapToIPv4();
        }
        if (address.Equals(IPAddress.Any) ||
            address.Equals(IPAddress.IPv6Any) ||
            address.IsIPv6LinkLocal ||
            address.IsIPv6SiteLocal ||
            address.IsIPv6Multicast)
        {
            return true;
        }
        var bytes = address.GetAddressBytes();
        if (bytes.Length == 4)
        {
            if (bytes[0] == 0 || bytes[0] >= 224 ||
                (bytes[0] == 169 && bytes[1] == 254))
            {
                return true;
            }
            // 允许本机/局域网/自建服务（127/8、10/8、172.16/12、192.168/16、100.64/10）。
            return false;
        }
        if (bytes.Length == 16 && bytes[0] == 0xFF)
        {
            return true;
        }
        // 允许 IPv6 环回 ::1 与唯一本地地址 fc00::/7。
        return false;
    }

    private static bool TryNormalizeOpenAiBaseUrl(string apiUrl, out string normalized, out string error)
    {
        normalized = string.Empty;
        error = string.Empty;
        var raw = (apiUrl ?? string.Empty).Trim();
        if (raw.Length == 0)
        {
            raw = "https://api.openai.com/v1";
        }
        if (!raw.Contains("://", StringComparison.Ordinal))
        {
            raw = "https://" + raw;
        }
        if (!Uri.TryCreate(raw, UriKind.Absolute, out var uri) ||
            (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps) ||
            string.IsNullOrWhiteSpace(uri.Host) ||
            !string.IsNullOrEmpty(uri.UserInfo))
        {
            error = "API 地址无效，请填写 http(s) 开头的完整地址";
            return false;
        }
        if (!string.IsNullOrEmpty(uri.Query) || !string.IsNullOrEmpty(uri.Fragment))
        {
            error = "API 地址不能包含查询参数或片段";
            return false;
        }
        if (IsBlockedOpenAiHost(uri.Host))
        {
            error = "API 地址不能指向链路本地、未指定或保留地址（本地自建请填写局域网 IP 或 localhost）";
            return false;
        }
        var path = (uri.AbsolutePath ?? string.Empty).TrimEnd('/');
        var suffixes = new[] { "/chat/completions", "/responses", "/messages", "/models" };
        var changed = true;
        while (changed)
        {
            changed = false;
            foreach (var suffix in suffixes)
            {
                if (path.EndsWith(suffix, StringComparison.OrdinalIgnoreCase))
                {
                    path = path.Substring(0, path.Length - suffix.Length).TrimEnd('/');
                    changed = true;
                    break;
                }
            }
        }
        normalized = uri.GetLeftPart(UriPartial.Authority) + path;
        return true;
    }

    private static string FormatOpenAiHttpFailure(int statusCode, string prefix)
    {
        var hint = statusCode == 401 || statusCode == 403
            ? "，请检查 API 密钥与接口格式"
            : statusCode == 404
                ? "，请检查 API 地址与接口格式"
                : statusCode == 429
                    ? "，请求过于频繁，请稍后重试"
                    : "，请查看服务商状态或稍后重试";
        return prefix + "（HTTP " + statusCode + "）" + hint;
    }

    private static string ResolveOpenAiApiUrl(string requestUrl)
    {
        var url = (requestUrl ?? string.Empty).Trim();
        if (!string.IsNullOrWhiteSpace(url))
        {
            return url;
        }
        url = Plugin.Instance?.Configuration?.OpenAiApiUrl?.Trim() ?? string.Empty;
        return string.IsNullOrWhiteSpace(url) ? "https://api.openai.com/v1" : url;
    }

    private static string ResolveOpenAiApiKey(string requestKey)
    {
        var key = (requestKey ?? string.Empty).Trim();
        if (!string.IsNullOrWhiteSpace(key))
        {
            return key;
        }
        return Plugin.Instance?.Configuration?.OpenAiApiKey?.Trim() ?? string.Empty;
    }

    private static string BuildOpenAiEndpoint(string baseUrl, string format, bool models)
    {
        var normalized = (baseUrl ?? string.Empty).TrimEnd('/');
        if (string.Equals(format, OpenAiFormatAnthropicMessages, StringComparison.OrdinalIgnoreCase))
        {
            var path = string.Empty;
            if (Uri.TryCreate(normalized, UriKind.Absolute, out var uri))
            {
                path = (uri.AbsolutePath ?? string.Empty).TrimEnd('/');
            }
            if (string.IsNullOrEmpty(path) || string.Equals(path, "/", StringComparison.Ordinal))
            {
                normalized += "/v1";
            }
            return normalized + (models ? "/models" : "/messages");
        }
        if (models)
        {
            return normalized + "/models";
        }
        return normalized + (string.Equals(format, OpenAiFormatResponses, StringComparison.OrdinalIgnoreCase)
            ? "/responses"
            : "/chat/completions");
    }

    private static async Task<string> ReadResponseTextLimitedAsync(HttpResponseMessage response, int maxBytes)
    {
        using var stream = await response.Content.ReadAsStreamAsync().ConfigureAwait(false);
        using var buffer = new MemoryStream();
        var chunk = new byte[8192];
        var total = 0;
        while (total < maxBytes)
        {
            var toRead = Math.Min(chunk.Length, maxBytes - total);
            var read = await stream.ReadAsync(chunk, 0, toRead).ConfigureAwait(false);
            if (read <= 0)
            {
                break;
            }
            buffer.Write(chunk, 0, read);
            total += read;
        }
        return Encoding.UTF8.GetString(buffer.ToArray());
    }

    private static HttpRequestMessage CreateOpenAiHttpRequest(HttpMethod method, string endpoint, string apiKey, string format)
    {
        var message = new HttpRequestMessage(method, endpoint);
        if (string.Equals(format, OpenAiFormatAnthropicMessages, StringComparison.OrdinalIgnoreCase))
        {
            message.Headers.TryAddWithoutValidation("x-api-key", apiKey);
            message.Headers.TryAddWithoutValidation("anthropic-version", "2023-06-01");
        }
        else
        {
            message.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", apiKey);
        }
        return message;
    }

    public async Task<object> Post(FetchOpenAiModelsRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var apiKey = ResolveOpenAiApiKey(request?.ApiKey);
            if (string.IsNullOrWhiteSpace(apiKey))
            {
                return new { error = "请先填写 API 密钥" };
            }
            var format = ResolveOpenAiApiFormat(request?.ApiFormat);
            if (!TryNormalizeOpenAiBaseUrl(ResolveOpenAiApiUrl(request?.ApiUrl), out var baseUrl, out var urlError))
            {
                return new { error = urlError };
            }
            var endpoint = BuildOpenAiEndpoint(baseUrl, format, true);
            using var message = CreateOpenAiHttpRequest(HttpMethod.Get, endpoint, apiKey, format);
            using var response = await SuggestionHttp.SendAsync(message, CancellationToken.None).ConfigureAwait(false);
            var responseBody = await ReadResponseTextLimitedAsync(response, 2 * 1024 * 1024).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                return new { error = FormatOpenAiHttpFailure((int)response.StatusCode, "获取模型列表失败") };
            }
            var models = new List<string>();
            try
            {
                using var document = JsonDocument.Parse(responseBody);
                var root = document.RootElement;
                if (root.ValueKind == JsonValueKind.Object &&
                    root.TryGetProperty("data", out var data) &&
                    data.ValueKind == JsonValueKind.Array)
                {
                    foreach (var item in data.EnumerateArray())
                    {
                        var id = item.ValueKind == JsonValueKind.Object &&
                                 item.TryGetProperty("id", out var idElement) &&
                                 idElement.ValueKind == JsonValueKind.String
                            ? (idElement.GetString() ?? string.Empty).Trim()
                            : string.Empty;
                        if (!string.IsNullOrWhiteSpace(id) && id.Length > 128)
                        {
                            id = id.Substring(0, 128);
                        }
                        if (!string.IsNullOrWhiteSpace(id) && !models.Contains(id, StringComparer.OrdinalIgnoreCase) && models.Count < 500)
                        {
                            models.Add(id);
                        }
                    }
                }
                else if (root.ValueKind == JsonValueKind.Array)
                {
                    foreach (var item in root.EnumerateArray())
                    {
                        var id = item.ValueKind == JsonValueKind.String
                            ? (item.GetString() ?? string.Empty).Trim()
                            : string.Empty;
                        if (!string.IsNullOrWhiteSpace(id) && id.Length > 128)
                        {
                            id = id.Substring(0, 128);
                        }
                        if (!string.IsNullOrWhiteSpace(id) && !models.Contains(id, StringComparer.OrdinalIgnoreCase) && models.Count < 500)
                        {
                            models.Add(id);
                        }
                    }
                }
            }
            catch (JsonException)
            {
                return new { error = "模型列表返回格式无法解析" };
            }
            if (models.Count == 0)
            {
                return new { error = "接口未返回可用模型" };
            }
            models.Sort(StringComparer.OrdinalIgnoreCase);
            return new { models, count = models.Count };
        }
        catch (Exception exception)
        {
            return new { error = "获取模型列表失败：" + TrimForMessage(exception.Message) };
        }
    }

    public async Task<object> Post(TestOpenAiRequest request)
    {
        var startedAt = System.Diagnostics.Stopwatch.StartNew();
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var apiKey = ResolveOpenAiApiKey(request?.ApiKey);
            if (string.IsNullOrWhiteSpace(apiKey))
            {
                return new { ok = false, error = "请先填写 API 密钥" };
            }
            var format = ResolveOpenAiApiFormat(request?.ApiFormat);
            if (!TryNormalizeOpenAiBaseUrl(ResolveOpenAiApiUrl(request?.ApiUrl), out var baseUrl, out var urlError))
            {
                return new { ok = false, error = urlError };
            }
            var endpoint = BuildOpenAiEndpoint(baseUrl, format, true);
            using var message = CreateOpenAiHttpRequest(HttpMethod.Get, endpoint, apiKey, format);
            using var response = await SuggestionHttp.SendAsync(message, CancellationToken.None).ConfigureAwait(false);
            var responseBody = await ReadResponseTextLimitedAsync(response, 2 * 1024 * 1024).ConfigureAwait(false);
            startedAt.Stop();
            if (!response.IsSuccessStatusCode)
            {
                return new
                {
                    ok = false,
                    latencyMs = startedAt.ElapsedMilliseconds,
                    error = FormatOpenAiHttpFailure((int)response.StatusCode, "连接失败")
                };
            }
            try
            {
                using var document = JsonDocument.Parse(responseBody);
                var root = document.RootElement;
                var hasModelList = root.ValueKind == JsonValueKind.Array ||
                                   (root.ValueKind == JsonValueKind.Object &&
                                    root.TryGetProperty("data", out var data) &&
                                    data.ValueKind == JsonValueKind.Array);
                if (!hasModelList)
                {
                    return new
                    {
                        ok = false,
                        latencyMs = startedAt.ElapsedMilliseconds,
                        error = "接口返回内容不是模型列表"
                    };
                }
            }
            catch (JsonException)
            {
                return new
                {
                    ok = false,
                    latencyMs = startedAt.ElapsedMilliseconds,
                    error = "接口返回内容不是有效的 JSON"
                };
            }
            return new
            {
                ok = true,
                latencyMs = startedAt.ElapsedMilliseconds,
                message = "连接成功（" + startedAt.ElapsedMilliseconds + " ms，仅验证地址与密钥）"
            };
        }
        catch (Exception exception)
        {
            startedAt.Stop();
            return new
            {
                ok = false,
                latencyMs = startedAt.ElapsedMilliseconds,
                error = "连接失败：" + TrimForMessage(exception.Message)
            };
        }
    }

    public async Task<object> Post(SyncLibraryGenresRequest request)
    {
        try
        {
            var authError = AuthorizeAdminRequest();
            if (authError != null) { return authError; }
            var libraryManager = ActorRuntime.LibraryManager;
            if (libraryManager == null)
            {
                return new { error = "library manager not ready" };
            }

            var projections = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
            var offset = 0;
            const int pageSize = 2000;
            const int maxRounds = 1000;
            var seenOffsets = new HashSet<int>();
            var rounds = 0;
            while (rounds < maxRounds && seenOffsets.Add(offset))
            {
                rounds++;
                var page = await ApiClient.GetGenreProjectionPageAsync(offset, pageSize, System.Threading.CancellationToken.None)
                    .ConfigureAwait(false);
                var items = page?.Items ?? new List<ApiClient.GenreProjectionItem>();
                foreach (var item in items)
                {
                    if (item == null || string.IsNullOrWhiteSpace(item.Provider) || string.IsNullOrWhiteSpace(item.Id))
                    {
                        continue;
                    }
                    projections[item.Provider.Trim() + "|" + item.Id.Trim()] = item.Genres ?? new List<string>();
                }
                if (page == null || items.Count == 0)
                {
                    break;
                }
                var nextOffset = offset + items.Count;
                if (nextOffset <= offset || nextOffset >= page.Total)
                {
                    break;
                }
                offset = nextOffset;
            }

            var syncVideoItems = libraryManager.GetItemList(new InternalItemsQuery
            {
                MediaTypes = new[] { MediaType.Video },
                Recursive = true,
                IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
            }) ?? Array.Empty<BaseItem>();
            var syncSeriesItems = libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { "Series" },
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            var allItems = syncVideoItems.Concat(syncSeriesItems).Where(item => item != null)
                .GroupBy(item => item.InternalId).Select(g => g.First()).ToList();

            var parentFilter = (request?.ParentId ?? string.Empty).Trim();
            List<BaseItem> scoped;
            if (parentFilter.Length > 0)
            {
                var userManager = ActorRuntime.UserManager;
                var user = Guid.TryParse(request?.UserId ?? "", out var ug) && userManager != null
                    ? userManager.GetUserById(ug) : null;
                scoped = FilterScopedItems(libraryManager, user, parentFilter, allItems);
            }
            else
            {
                scoped = allItems;
            }

            int scanned = 0, matched = 0, updated = 0, errors = 0;
            var dryRun = ParseBoolParam(request?.DryRun);
            foreach (var item in scoped)
            {
                if (item == null) { continue; }
                var rawPid = item.GetProviderId(Plugin.ProviderId);
                if (string.IsNullOrWhiteSpace(rawPid)) { continue; }
                scanned++;
                var pid = Jellyfin.Plugin.MetaTube.Helpers.ProviderId.Parse(rawPid);
                if (string.IsNullOrWhiteSpace(pid.Provider) || string.IsNullOrWhiteSpace(pid.Id)) { continue; }
                var key = pid.Provider + "|" + pid.Id;
                if (!projections.TryGetValue(key, out var mapped))
                {
                    continue;
                }
                matched++;

                var target = new List<string>();
                foreach (var g in mapped)
                {
                    var name = (g ?? string.Empty).Trim();
                    if (name.Length > 0 && !target.Contains(name, StringComparer.OrdinalIgnoreCase))
                    {
                        target.Add(name);
                    }
                }
                // 保留本地字幕标记，避免同步抹掉中文字幕角标判断。
                foreach (var existing in item.Genres ?? Array.Empty<string>())
                {
                    if (string.Equals(existing, "中文字幕", StringComparison.OrdinalIgnoreCase) &&
                        !target.Contains(existing, StringComparer.OrdinalIgnoreCase))
                    {
                        target.Add(existing);
                    }
                }
                target = target.OrderBy(x => x, StringComparer.Ordinal).ToList();

                var current = (item.Genres ?? Array.Empty<string>()).Where(x => !string.IsNullOrWhiteSpace(x))
                    .Select(x => x.Trim()).OrderBy(x => x, StringComparer.Ordinal).ToList();
                if (target.SequenceEqual(current, StringComparer.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (!dryRun)
                {
                    try
                    {
                        item.Genres = target.ToArray();
                        libraryManager.UpdateItem(item, item, ItemUpdateType.MetadataEdit, null);
                        updated++;
                    }
                    catch (Exception ex)
                    {
                        errors++;
                        ActorRuntime.WriteLog($"同步流派失败 {item.Name}: {ex.Message}");
                    }
                }
                else
                {
                    updated++;
                }
            }

            lock (GenreCacheLock)
            {
                GenreCache.Clear();
                TagCache.Clear();
            }
            LibraryCacheService.InvalidateGenresAndTags();
            LibraryCacheService.ScheduleRefresh(TimeSpan.FromSeconds(1));

            return new { scanned, matched, updated, errors, dryRun };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("同步流派到媒体库失败: " + exception);
            return new { error = TrimForMessage(exception.Message) };
        }
    }

    private static bool ResolveUserBool(PluginConfiguration configuration, string userId, string key, bool fallback)
    {
        if (configuration == null || string.IsNullOrWhiteSpace(userId) ||
            string.IsNullOrWhiteSpace(configuration.UserEnhanceSettings))
        {
            return fallback;
        }
        try
        {
            using var doc = System.Text.Json.JsonDocument.Parse(configuration.UserEnhanceSettings);
            if (doc.RootElement.ValueKind == System.Text.Json.JsonValueKind.Object &&
                doc.RootElement.TryGetProperty(userId, out var user) &&
                user.ValueKind == System.Text.Json.JsonValueKind.Object &&
                user.TryGetProperty(key, out var value) &&
                (value.ValueKind == System.Text.Json.JsonValueKind.True || value.ValueKind == System.Text.Json.JsonValueKind.False))
            {
                return value.GetBoolean();
            }
        }
        catch
        {
        }
        return fallback;
    }

    private static List<string> ParseOverviewAliases(string overview)
    {
        var result = new List<string>();
        if (string.IsNullOrWhiteSpace(overview))
        {
            return result;
        }

        var text = System.Text.RegularExpressions.Regex.Replace(overview, @"<br\s*/?>", "\n",
            System.Text.RegularExpressions.RegexOptions.IgnoreCase);
        foreach (var rawLine in text.Split('\n'))
        {
            var line = rawLine.Trim();
            var colon = line.IndexOf(':');
            var cnColon = line.IndexOf('：');
            var index = colon < 0 ? cnColon : (cnColon < 0 ? colon : Math.Min(colon, cnColon));
            if (index <= 0)
            {
                continue;
            }

            var key = line.Substring(0, index).Trim();
            if (key != "别名" && key != "別名")
            {
                continue;
            }

            foreach (var part in line.Substring(index + 1).Split(',', '，', '、', ';', '；', '|'))
            {
                var alias = part.Trim();
                if (alias.Length > 0 && !result.Contains(alias, StringComparer.OrdinalIgnoreCase))
                {
                    result.Add(alias);
                }
            }
        }
        return result;
    }

    private static readonly Dictionary<string, string> SmartFieldKinds = new(StringComparer.OrdinalIgnoreCase)
    {
        ["movieName"] = "string", ["episodeName"] = "string", ["series"] = "string",
        ["overview"] = "string", ["path"] = "string", ["officialRating"] = "string", ["customRating"] = "string",
        ["mediaType"] = "string", ["album"] = "string",
        ["genres"] = "list", ["tags"] = "list", ["actors"] = "list", ["directors"] = "list",
        ["studios"] = "list", ["country"] = "list",
        ["year"] = "number", ["rating"] = "number", ["criticRating"] = "number", ["userRating"] = "number",
        ["runtime"] = "number", ["resolutionWidth"] = "number", ["resolutionHeight"] = "number",
        ["bitrate"] = "number", ["season"] = "number", ["episode"] = "number", ["playCount"] = "number",
        ["releaseDate"] = "date", ["dateCreated"] = "date", ["dateModified"] = "date", ["lastPlayed"] = "date",
        ["played"] = "bool", ["favorite"] = "bool"
    };

    private static readonly Dictionary<string, string> SmartOrders = new(StringComparer.OrdinalIgnoreCase)
    {
        ["releaseDateDesc"] = "releaseDateDesc", ["releaseDateAsc"] = "releaseDateAsc",
        ["dateCreatedDesc"] = "dateCreatedDesc", ["dateCreated"] = "dateCreated",
        ["name"] = "name", ["nameDesc"] = "nameDesc", ["ratingDesc"] = "ratingDesc", ["random"] = "random"
    };

    private static readonly Dictionary<string, string> SmartShuffles = new(StringComparer.OrdinalIgnoreCase)
    {
        ["none"] = "none", ["daily"] = "daily", ["weekly"] = "weekly", ["monthly"] = "monthly"
    };

    private sealed class SmartLibrarySnapshot
    {
        public int ItemCount { get; set; }
        public Dictionary<string, int> Genres { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> Tags { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> Actors { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> Directors { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> Studios { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> Countries { get; } = new(StringComparer.OrdinalIgnoreCase);
        public List<string> Titles { get; } = new();
        public List<string> TextCorpus { get; } = new();
        public int? MinYear { get; set; }
        public int? MaxYear { get; set; }
        public double? MinRating { get; set; }
        public double? MaxRating { get; set; }
        public Dictionary<string, int> MediaTypes { get; } = new(StringComparer.OrdinalIgnoreCase);

        public Dictionary<string, int> GetFieldValues(string field)
        {
            switch ((field ?? string.Empty).ToLowerInvariant())
            {
                case "genres": return Genres;
                case "tags": return Tags;
                case "actors": return Actors;
                case "directors": return Directors;
                case "studios": return Studios;
                case "country": return Countries;
                default: return null;
            }
        }
    }

    private sealed class SmartLibrarySnapshotCacheEntry
    {
        public DateTime CreatedAt { get; set; }
        public SmartLibrarySnapshot Snapshot { get; set; }
    }

    private static readonly object SmartLibrarySnapshotLock = new();
    private static readonly Dictionary<string, SmartLibrarySnapshotCacheEntry> SmartLibrarySnapshotCache = new(StringComparer.OrdinalIgnoreCase);

    private static readonly SemaphoreSlim SmartLibrarySnapshotGate = new(1, 1);

    private static SmartLibrarySnapshot GetSmartLibrarySnapshot(string userId, out string error)
    {
        error = string.Empty;
        var libraryManager = ActorRuntime.LibraryManager;
        var userManager = ActorRuntime.UserManager;
        if (libraryManager == null || userManager == null)
        {
            error = "媒体库尚未就绪，请稍后重试";
            return null;
        }
        if (!Guid.TryParse((userId ?? string.Empty).Trim(), out var userGuid))
        {
            error = "无法识别当前用户，请刷新页面后重试";
            return null;
        }
        var user = userManager.GetUserById(userGuid);
        if (user == null)
        {
            error = "无法读取当前用户媒体库";
            return null;
        }
        var cacheKey = userGuid.ToString("N");
        lock (SmartLibrarySnapshotLock)
        {
            if (SmartLibrarySnapshotCache.TryGetValue(cacheKey, out var cached) &&
                cached.Snapshot != null &&
                DateTime.UtcNow - cached.CreatedAt < TimeSpan.FromSeconds(60))
            {
                return cached.Snapshot;
            }
        }

        SmartLibrarySnapshotGate.Wait();
        try
        {
            lock (SmartLibrarySnapshotLock)
            {
                if (SmartLibrarySnapshotCache.TryGetValue(cacheKey, out var cached) &&
                    cached.Snapshot != null &&
                    DateTime.UtcNow - cached.CreatedAt < TimeSpan.FromSeconds(60))
                {
                    return cached.Snapshot;
                }
            }

            var snapshot = new SmartLibrarySnapshot();
            var items = QueryScopedVideoAndSeries(libraryManager, user, null) ?? new List<BaseItem>();
            snapshot.ItemCount = items.Count;
            foreach (var item in items)
            {
                if (item == null)
                {
                    continue;
                }
                try
                {
                    AddCounts(snapshot.Genres, item.Genres);
                    AddCounts(snapshot.Tags, item.Tags);
                    AddCounts(snapshot.Studios, item.Studios);
                    AddCounts(snapshot.Countries, item.ProductionLocations);
                    var title = SanitizePromptText((item.Name ?? string.Empty).Trim(), 200);
                    if (title.Length > 0 && snapshot.Titles.Count < 4000)
                    {
                        snapshot.Titles.Add(title);
                    }
                    var corpusParts = new List<string> { title, SanitizePromptText(item.Overview ?? string.Empty, 300) };
                    if (item.Genres != null)
                    {
                        corpusParts.AddRange(item.Genres.Where(g => !string.IsNullOrWhiteSpace(g)).Select(g => SanitizePromptText(g, 80)));
                    }
                    if (item.Tags != null)
                    {
                        corpusParts.AddRange(item.Tags.Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => SanitizePromptText(t, 80)));
                    }
                    var corpus = string.Join(" ", corpusParts.Where(part => !string.IsNullOrWhiteSpace(part)));
                    if (corpus.Length > 0 && snapshot.TextCorpus.Count < 4000)
                    {
                        snapshot.TextCorpus.Add(corpus.Length > 400 ? corpus.Substring(0, 400) : corpus);
                    }
                    if (item.ProductionYear.HasValue && item.ProductionYear.Value > 0)
                    {
                        var year = item.ProductionYear.Value;
                        snapshot.MinYear = snapshot.MinYear.HasValue ? Math.Min(snapshot.MinYear.Value, year) : year;
                        snapshot.MaxYear = snapshot.MaxYear.HasValue ? Math.Max(snapshot.MaxYear.Value, year) : year;
                    }
                    if (item.CommunityRating.HasValue)
                    {
                        var rating = item.CommunityRating.Value;
                        snapshot.MinRating = snapshot.MinRating.HasValue ? Math.Min(snapshot.MinRating.Value, rating) : rating;
                        snapshot.MaxRating = snapshot.MaxRating.HasValue ? Math.Max(snapshot.MaxRating.Value, rating) : rating;
                    }
                    var mediaType = item is MediaBrowser.Controller.Entities.Movies.Movie ? "Movie" :
                        string.Equals(item.GetType().Name, "MusicVideo", StringComparison.OrdinalIgnoreCase) ? "MusicVideo" :
                        item is MediaBrowser.Controller.Entities.TV.Episode ? "Episode" :
                        item is MediaBrowser.Controller.Entities.TV.Series ? "Series" :
                        item is MediaBrowser.Controller.Entities.Video ? "Video" : item.GetType().Name;
                    if (!snapshot.MediaTypes.ContainsKey(mediaType))
                    {
                        snapshot.MediaTypes[mediaType] = 0;
                    }
                    snapshot.MediaTypes[mediaType]++;

                    var people = libraryManager.GetItemPeople(item);
                    if (people != null)
                    {
                        foreach (var person in people)
                        {
                            if (person == null || string.IsNullOrWhiteSpace(person.Name))
                            {
                                continue;
                            }
                            var name = SanitizePromptText(person.Name.Trim(), 120);
                            if (name.Length == 0)
                            {
                                continue;
                            }
                            if (person.Type == PersonType.Actor || person.Type == PersonType.GuestStar)
                            {
                                if (!snapshot.Actors.ContainsKey(name))
                                {
                                    snapshot.Actors[name] = 0;
                                }
                                snapshot.Actors[name]++;
                            }
                            else if (person.Type == PersonType.Director)
                            {
                                if (!snapshot.Directors.ContainsKey(name))
                                {
                                    snapshot.Directors[name] = 0;
                                }
                                snapshot.Directors[name]++;
                            }
                        }
                    }
                }
                catch
                {
                }
            }
            var now = DateTime.UtcNow;
            lock (SmartLibrarySnapshotLock)
            {
                foreach (var expired in SmartLibrarySnapshotCache
                    .Where(pair => now - pair.Value.CreatedAt > TimeSpan.FromMinutes(10))
                    .Select(pair => pair.Key)
                    .ToList())
                {
                    SmartLibrarySnapshotCache.Remove(expired);
                }
                SmartLibrarySnapshotCache[cacheKey] = new SmartLibrarySnapshotCacheEntry
                {
                    CreatedAt = now,
                    Snapshot = snapshot
                };
                while (SmartLibrarySnapshotCache.Count > 32)
                {
                    var oldest = SmartLibrarySnapshotCache.OrderBy(pair => pair.Value.CreatedAt).First().Key;
                    SmartLibrarySnapshotCache.Remove(oldest);
                }
            }
            return snapshot;
        }
        finally
        {
            SmartLibrarySnapshotGate.Release();
        }
    }

    private static void AddCounts(Dictionary<string, int> map, IEnumerable<string> values)
    {
        if (map == null || values == null)
        {
            return;
        }
        foreach (var raw in values)
        {
            var name = (raw ?? string.Empty).Trim();
            if (name.Length == 0)
            {
                continue;
            }
            if (!map.ContainsKey(name))
            {
                map[name] = 0;
            }
            map[name]++;
        }
    }

    private static List<KeyValuePair<string, int>> TopValues(Dictionary<string, int> map, int limit)
    {
        return (map ?? new Dictionary<string, int>())
            .OrderByDescending(pair => pair.Value)
            .ThenBy(pair => pair.Key, StringComparer.OrdinalIgnoreCase)
            .Take(limit)
            .ToList();
    }

    private static string FormatValueList(IEnumerable<KeyValuePair<string, int>> values)
    {
        return string.Join("、", values.Select(pair => pair.Key + "(" + pair.Value + ")"));
    }

    private static List<KeyValuePair<string, int>> MatchValues(Dictionary<string, int> map, string queryText)
    {
        var text = (queryText ?? string.Empty).Trim().ToLowerInvariant();
        if (text.Length == 0 || map == null)
        {
            return new List<KeyValuePair<string, int>>();
        }
        return map
            .Where(pair => pair.Key.Length >= 2 && text.Contains(pair.Key.ToLowerInvariant()))
            .OrderByDescending(pair => pair.Value)
            .Take(20)
            .ToList();
    }

    private static char NormalizeCjkChar(char ch)
    {
        switch (ch)
        {
            case '藥':
            case '薬':
                return '药';
            case '醫': return '医';
            case '學': return '学';
            case '體': return '体';
            case '戀': return '恋';
            case '愛': return '爱';
            case '婦': return '妇';
            case '癡': return '痴';
            case '漢': return '汉';
            case '車': return '车';
            case '馬': return '马';
            case '門': return '门';
            case '關': return '关';
            case '強': return '强';
            case '實': return '实';
            case '賣': return '卖';
            case '買': return '买';
            case '頭': return '头';
            case '顏': return '颜';
            case '臉': return '脸';
            case '髮': return '发';
            default: return ch;
        }
    }

    private static bool IsCjkChar(char ch)
    {
        return (ch >= 0x3400 && ch <= 0x9FFF) || (ch >= 0xF900 && ch <= 0xFAFF);
    }

    private static void AddTermWindow(string text, int start, int length, Dictionary<string, int> counts)
    {
        if (text == null || counts == null || start < 0 || start + length > text.Length)
        {
            return;
        }
        for (var i = start; i < start + length; i++)
        {
            if (!IsCjkChar(text[i]))
            {
                return;
            }
        }
        var term = text.Substring(start, length);
        if (!counts.ContainsKey(term))
        {
            counts[term] = 0;
        }
        counts[term]++;
    }

    private static readonly HashSet<char> RelatedTermStopChars = new()
    {
        '我', '你', '他', '她', '它', '的', '了', '是', '在', '有', '和', '或', '者', '一', '部', '个',
        '想', '要', '写', '看', '收', '藏', '夹', '题', '材', '影', '片', '视', '频', '系', '列', '最',
        '多', '少', '按', '照', '排', '序', '评', '分', '高', '低', '年', '以', '后', '前', '里',
        '那', '这', '些', '么', '吗', '吧', '呢', '把', '被', '给', '让', '用', '全', '都', '只', '不',
        '没', '与', '及', '等', '可', '能', '会', '就', '也', '还', '很', '太', '更', '再', '又',
        '每', '各', '某', '该', '本', '此', '其', '之', '为', '于', '而', '则', '但', '若', '如', '果',
        '生', '成', '电', '剧', '集', '连', '续', '帮', '请', '做', '弄', '搞', '找', '立', '建', '制', '作'
    };

    private static List<KeyValuePair<string, int>> FindLocalRelatedTerms(SmartLibrarySnapshot snapshot, string queryText)
    {
        var queryBigrams = new HashSet<string>(StringComparer.Ordinal);
        var queryValue = queryText ?? string.Empty;
        for (var i = 0; i + 1 < queryValue.Length; i++)
        {
            var a = queryValue[i];
            var b = queryValue[i + 1];
            if (!IsCjkChar(a) || !IsCjkChar(b))
            {
                continue;
            }
            var na = NormalizeCjkChar(a);
            var nb = NormalizeCjkChar(b);
            if (!IsCjkChar(na) || !IsCjkChar(nb) ||
                RelatedTermStopChars.Contains(na) || RelatedTermStopChars.Contains(nb))
            {
                continue;
            }
            queryBigrams.Add(new string(new[] { na, nb }));
        }
        if (queryBigrams.Count == 0 || snapshot?.TextCorpus == null || snapshot.TextCorpus.Count == 0)
        {
            return new List<KeyValuePair<string, int>>();
        }
        var counts = new Dictionary<string, int>(StringComparer.Ordinal);
        foreach (var text in snapshot.TextCorpus)
        {
            if (string.IsNullOrEmpty(text))
            {
                continue;
            }
            var normalizedChars = new char[text.Length];
            for (var i = 0; i < text.Length; i++)
            {
                normalizedChars[i] = NormalizeCjkChar(text[i]);
            }
            var normalizedText = new string(normalizedChars);
            for (var i = 0; i + 1 < normalizedText.Length; i++)
            {
                var a = normalizedText[i];
                var b = normalizedText[i + 1];
                if (!IsCjkChar(a) || !IsCjkChar(b))
                {
                    continue;
                }
                if (!queryBigrams.Contains(new string(new[] { a, b })))
                {
                    continue;
                }
                AddTermWindow(normalizedText, i, 2, counts);
                AddTermWindow(normalizedText, i, 3, counts);
                AddTermWindow(normalizedText, i - 1, 3, counts);
            }
        }
        return counts
            .Where(pair => pair.Value >= 2 && pair.Key.Length >= 2)
            .OrderByDescending(pair => pair.Value)
            .ThenBy(pair => pair.Key, StringComparer.Ordinal)
            .Take(20)
            .ToList();
    }

    private const string SmartTagsPattern = "标签|tag";
    private const string SmartMoviePattern = "电影|影片|片子|视频|movie";
    private const string SmartSeriesPattern = "电视剧|剧集|连续剧|动漫|番剧|动画|综艺|纪录片|series";
    private const string SmartEpisodePattern = "单集|分集|集标题|某一集|第\\s*[0-9一二三四五六七八九十百]+\\s*集|episode";
    private const string SmartNegationPattern = "(不要|别|不用|无需|不需要|不加|排除|去掉|禁止|不看|不想|不要看|非(?!常))";

    private static bool IsNegatedTermAt(string text, int matchIndex)
    {
        if (string.IsNullOrEmpty(text) || matchIndex <= 0)
        {
            return false;
        }
        var start = Math.Max(0, matchIndex - 16);
        for (var i = matchIndex - 1; i >= start; i--)
        {
            var ch = text[i];
            if (ch == '，' || ch == '。' || ch == '；' || ch == ';' || ch == ',' || ch == '.' ||
                ch == '!' || ch == '?' || ch == '！' || ch == '？' || ch == '\n' || ch == '\r')
            {
                start = i + 1;
                break;
            }
        }
        var window = text.Substring(start, matchIndex - start);
        return Regex.IsMatch(window, SmartNegationPattern, RegexOptions.IgnoreCase);
    }

    private static bool HasPositiveTerm(string text, string termPattern)
    {
        var value = text ?? string.Empty;
        foreach (Match match in Regex.Matches(value, termPattern, RegexOptions.IgnoreCase))
        {
            if (!IsNegatedTermAt(value, match.Index))
            {
                return true;
            }
        }
        return false;
    }

    private static bool HasNegatedTerm(string text, string termPattern)
    {
        var value = text ?? string.Empty;
        foreach (Match match in Regex.Matches(value, termPattern, RegexOptions.IgnoreCase))
        {
            if (IsNegatedTermAt(value, match.Index))
            {
                return true;
            }
        }
        return false;
    }

    private static string BuildSmartLibraryContext(SmartLibrarySnapshot snapshot, string queryText)
    {
        queryText = SanitizePromptText(queryText ?? string.Empty, 400);
        var sb = new StringBuilder();
        sb.Append("本地媒体库：共 ").Append(snapshot.ItemCount).Append(" 条视频/剧集条目。\n");
        var allowTags = HasPositiveTerm(queryText, SmartTagsPattern);
        var genres = TopValues(snapshot.Genres, 180);
        var tags = allowTags ? TopValues(snapshot.Tags, 120) : new List<KeyValuePair<string, int>>();
        var actors = TopValues(snapshot.Actors, 120);
        var directors = TopValues(snapshot.Directors, 40);
        var studios = TopValues(snapshot.Studios, 80);
        var countries = TopValues(snapshot.Countries, 40);
        sb.Append("- genres 流派/题材（共 ").Append(snapshot.Genres.Count).Append(" 个）：")
            .Append(genres.Count > 0 ? FormatValueList(genres) : "（空）").Append("\n");
        if (allowTags)
        {
            sb.Append("- tags 标签（共 ").Append(snapshot.Tags.Count).Append(" 个）：")
                .Append(tags.Count > 0 ? FormatValueList(tags) : "（空，本地库没有标签数据）").Append("\n");
        }
        sb.Append("- actors 演员（共 ").Append(snapshot.Actors.Count).Append(" 人，按作品数前 120）：")
            .Append(actors.Count > 0 ? FormatValueList(actors) : "（空）").Append("\n");
        sb.Append("- directors 导演（共 ").Append(snapshot.Directors.Count).Append(" 人，前 40）：")
            .Append(directors.Count > 0 ? FormatValueList(directors) : "（空）").Append("\n");
        sb.Append("- studios 片商（共 ").Append(snapshot.Studios.Count).Append(" 家，前 80）：")
            .Append(studios.Count > 0 ? FormatValueList(studios) : "（空）").Append("\n");
        sb.Append("- country 国家/地区（共 ").Append(snapshot.Countries.Count).Append(" 个）：")
            .Append(countries.Count > 0 ? FormatValueList(countries) : "（空，本地库没有国家/地区数据，不要使用 country 条件）").Append("\n");
        if (snapshot.MinYear.HasValue || snapshot.MaxYear.HasValue)
        {
            sb.Append("- 年份范围：").Append(snapshot.MinYear?.ToString(CultureInfo.InvariantCulture) ?? "?")
                .Append(" - ").Append(snapshot.MaxYear?.ToString(CultureInfo.InvariantCulture) ?? "?").Append("\n");
        }
        if (snapshot.MinRating.HasValue || snapshot.MaxRating.HasValue)
        {
            sb.Append("- 评分范围：").Append(snapshot.MinRating?.ToString("0.0", CultureInfo.InvariantCulture) ?? "?")
                .Append(" - ").Append(snapshot.MaxRating?.ToString("0.0", CultureInfo.InvariantCulture) ?? "?").Append("\n");
        }
        if (snapshot.MediaTypes.Count > 0)
        {
            sb.Append("- 媒体类型：").Append(FormatValueList(snapshot.MediaTypes.OrderByDescending(p => p.Value))).Append("\n");
        }
        var sampleTitles = snapshot.Titles.Take(12).ToList();
        if (sampleTitles.Count > 0)
        {
            sb.Append("- 标题示例：").Append(string.Join(" | ", sampleTitles)).Append("\n");
        }

        var relatedTerms = FindLocalRelatedTerms(snapshot, queryText);
        if (relatedTerms.Count > 0)
        {
            sb.Append("- 本地标题/简介中与用户描述字符相关的实际用词（原文写法+出现次数）：")
                .Append(FormatValueList(relatedTerms)).Append("\n");
        }
        var matchedGenres = MatchValues(snapshot.Genres, queryText);
        var matchedTags = allowTags ? MatchValues(snapshot.Tags, queryText) : new List<KeyValuePair<string, int>>();
        var matchedActors = MatchValues(snapshot.Actors, queryText);
        var matchedDirectors = MatchValues(snapshot.Directors, queryText);
        var matchedStudios = MatchValues(snapshot.Studios, queryText);
        var terms = matchedGenres.Select(p => p.Key)
            .Concat(matchedTags.Select(p => p.Key))
            .Concat(matchedActors.Select(p => p.Key))
            .Concat(matchedDirectors.Select(p => p.Key))
            .Concat(matchedStudios.Select(p => p.Key))
            .Concat(relatedTerms.Take(6).Select(p => p.Key))
            .ToList();
        foreach (Match match in Regex.Matches(queryText ?? string.Empty, @"[A-Za-z0-9]{2,}"))
        {
            if (!terms.Contains(match.Value, StringComparer.OrdinalIgnoreCase))
            {
                terms.Add(match.Value);
            }
        }
        var matchedTitles = new List<string>();
        if (terms.Count > 0)
        {
            matchedTitles = snapshot.Titles
                .Where(title => terms.Any(term => title.IndexOf(term, StringComparison.OrdinalIgnoreCase) >= 0))
                .Take(8)
                .ToList();
        }
        sb.Append("\n与用户描述直接匹配的本地数据（必须优先使用这些真实值）：\n");
        sb.Append("- 匹配到的本地流派：").Append(matchedGenres.Count > 0 ? FormatValueList(matchedGenres) : "无").Append("\n");
        if (allowTags)
        {
            sb.Append("- 匹配到的本地标签：").Append(matchedTags.Count > 0 ? FormatValueList(matchedTags) : (snapshot.Tags.Count == 0 ? "无（本地 tags 为空，禁止使用 tags 表示题材）" : "无")).Append("\n");
        }
        sb.Append("- 匹配到的本地演员：").Append(matchedActors.Count > 0 ? FormatValueList(matchedActors) : "无（不要编造演员名）").Append("\n");
        sb.Append("- 匹配到的本地导演：").Append(matchedDirectors.Count > 0 ? FormatValueList(matchedDirectors) : "无").Append("\n");
        sb.Append("- 匹配到的本地片商：").Append(matchedStudios.Count > 0 ? FormatValueList(matchedStudios) : "无").Append("\n");
        if (matchedTitles.Count > 0)
        {
            sb.Append("- 包含匹配关键词的标题示例：").Append(string.Join(" | ", matchedTitles)).Append("\n");
        }
        var context = sb.ToString();
        return context.Length > 12000 ? context.Substring(0, 12000) : context;
    }

    private static string BuildSmartLibraryNote(SmartLibrarySnapshot snapshot, string queryText)
    {
        var parts = new List<string>();
        var allowTags = HasPositiveTerm(queryText, SmartTagsPattern);
        var matchedGenres = MatchValues(snapshot.Genres, queryText);
        var matchedTags = allowTags ? MatchValues(snapshot.Tags, queryText) : new List<KeyValuePair<string, int>>();
        var matchedActors = MatchValues(snapshot.Actors, queryText);
        if (matchedGenres.Count > 0)
        {
            parts.Add("流派 " + FormatValueList(matchedGenres.Take(3)));
        }
        if (matchedTags.Count > 0)
        {
            parts.Add("标签 " + FormatValueList(matchedTags.Take(3)));
        }
        if (matchedActors.Count > 0)
        {
            parts.Add("演员 " + FormatValueList(matchedActors.Take(3)));
        }
        if (allowTags && snapshot.Tags.Count == 0)
        {
            parts.Add("本地标签为空");
        }
        if (parts.Count == 0)
        {
            var related = FindLocalRelatedTerms(snapshot, queryText);
            if (related.Count > 0)
            {
                parts.Add("文本相关词 " + FormatValueList(related.Take(3)));
            }
        }
        return "已读取本地库 " + snapshot.ItemCount + " 条" + (parts.Count > 0 ? "；" + string.Join("；", parts) : "");
    }

    private static bool ListValueMatches(string localValue, string op, string value)
    {
        var v = value ?? string.Empty;
        switch ((op ?? string.Empty).ToLowerInvariant())
        {
            case "equals":
            case "notequals":
                return string.Equals(localValue, v, StringComparison.OrdinalIgnoreCase);
            case "startswith":
                return localValue.StartsWith(v, StringComparison.OrdinalIgnoreCase);
            case "endswith":
                return localValue.EndsWith(v, StringComparison.OrdinalIgnoreCase);
            case "regex":
            case "notregex":
                return true;
            default:
                return localValue.IndexOf(v, StringComparison.OrdinalIgnoreCase) >= 0;
        }
    }

    private static async Task<(bool Ok, string Content, string Error)> RequestOpenAiChatAsync(
        string systemPrompt, string userPrompt, int maxTokens)
    {
        var config = Plugin.Instance?.Configuration;
        var apiKey = config?.OpenAiApiKey?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(apiKey))
        {
            return (false, string.Empty, "请先在插件设置中填写 API 密钥（服务 → AI 服务）");
        }
        var format = NormalizeOpenAiApiFormat(config?.OpenAiApiFormat);
        if (!TryNormalizeOpenAiBaseUrl(config?.OpenAiApiUrl, out var baseUrl, out var urlError))
        {
            return (false, string.Empty, urlError);
        }
        var endpoint = BuildOpenAiEndpoint(baseUrl, format, false);
        var model = (config?.OpenAiModel ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(model))
        {
            model = string.Equals(format, OpenAiFormatAnthropicMessages, StringComparison.OrdinalIgnoreCase)
                ? "claude-3-5-haiku-latest"
                : "gpt-4o-mini";
        }

        object payload;
        if (string.Equals(format, OpenAiFormatResponses, StringComparison.OrdinalIgnoreCase))
        {
            payload = new
            {
                model,
                instructions = systemPrompt,
                input = userPrompt,
                temperature = 0,
                max_output_tokens = maxTokens,
                stream = false
            };
        }
        else if (string.Equals(format, OpenAiFormatAnthropicMessages, StringComparison.OrdinalIgnoreCase))
        {
            payload = new
            {
                model,
                system = systemPrompt,
                messages = new object[] { new { role = "user", content = userPrompt } },
                temperature = 0,
                max_tokens = maxTokens,
                stream = false
            };
        }
        else
        {
            payload = new
            {
                model,
                messages = new object[]
                {
                    new { role = "system", content = systemPrompt },
                    new { role = "user", content = userPrompt }
                },
                temperature = 0,
                max_tokens = maxTokens,
                stream = false
            };
        }

        using var message = CreateOpenAiHttpRequest(HttpMethod.Post, endpoint, apiKey, format);
        message.Content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
        using var response = await SuggestionHttp.SendAsync(message, CancellationToken.None).ConfigureAwait(false);
        var responseBody = await ReadResponseTextLimitedAsync(response, 2 * 1024 * 1024).ConfigureAwait(false);
        if (!response.IsSuccessStatusCode)
        {
            return (false, string.Empty, FormatOpenAiHttpFailure((int)response.StatusCode, "AI 服务返回错误"));
        }

        string content = string.Empty;
        string finishReason = string.Empty;
        try
        {
            using var document = JsonDocument.Parse(responseBody);
            var root = document.RootElement;
            if (root.ValueKind != JsonValueKind.Object)
            {
                return (false, string.Empty, "AI 服务返回格式无法解析");
            }
            if (string.Equals(format, OpenAiFormatAnthropicMessages, StringComparison.OrdinalIgnoreCase))
            {
                if (root.TryGetProperty("content", out var contentArray) && contentArray.ValueKind == JsonValueKind.Array)
                {
                    var builder = new StringBuilder();
                    foreach (var block in contentArray.EnumerateArray())
                    {
                        if (block.ValueKind != JsonValueKind.Object)
                        {
                            continue;
                        }
                        if (block.TryGetProperty("type", out var blockType) &&
                            blockType.ValueKind == JsonValueKind.String &&
                            !string.Equals(blockType.GetString(), "text", StringComparison.OrdinalIgnoreCase))
                        {
                            continue;
                        }
                        if (block.TryGetProperty("text", out var textElement) && textElement.ValueKind == JsonValueKind.String)
                        {
                            builder.Append(textElement.GetString());
                        }
                    }
                    content = builder.ToString();
                }
                if (root.TryGetProperty("stop_reason", out var stopReason) && stopReason.ValueKind == JsonValueKind.String)
                {
                    finishReason = stopReason.GetString() ?? string.Empty;
                }
            }
            else if (string.Equals(format, OpenAiFormatResponses, StringComparison.OrdinalIgnoreCase))
            {
                if (root.TryGetProperty("output_text", out var outputText) && outputText.ValueKind == JsonValueKind.String)
                {
                    content = outputText.GetString() ?? string.Empty;
                }
                if (string.IsNullOrWhiteSpace(content) &&
                    root.TryGetProperty("output", out var outputArray) && outputArray.ValueKind == JsonValueKind.Array)
                {
                    var builder = new StringBuilder();
                    foreach (var item in outputArray.EnumerateArray())
                    {
                        if (item.ValueKind != JsonValueKind.Object)
                        {
                            continue;
                        }
                        if (item.TryGetProperty("content", out var parts) && parts.ValueKind == JsonValueKind.Array)
                        {
                            foreach (var part in parts.EnumerateArray())
                            {
                                if (part.ValueKind == JsonValueKind.Object &&
                                    part.TryGetProperty("text", out var partText) &&
                                    partText.ValueKind == JsonValueKind.String)
                                {
                                    builder.Append(partText.GetString());
                                }
                            }
                        }
                        else if (item.TryGetProperty("text", out var itemText) && itemText.ValueKind == JsonValueKind.String)
                        {
                            builder.Append(itemText.GetString());
                        }
                    }
                    content = builder.ToString();
                }
                if (root.TryGetProperty("incomplete_details", out var incomplete) &&
                    incomplete.ValueKind == JsonValueKind.Object &&
                    incomplete.TryGetProperty("reason", out var incompleteReason) &&
                    incompleteReason.ValueKind == JsonValueKind.String)
                {
                    finishReason = incompleteReason.GetString() ?? string.Empty;
                }
                if (root.TryGetProperty("choices", out var fallbackChoices) &&
                    fallbackChoices.ValueKind == JsonValueKind.Array && fallbackChoices.GetArrayLength() > 0)
                {
                    var choice = fallbackChoices[0];
                    if (choice.TryGetProperty("finish_reason", out var finish) && finish.ValueKind == JsonValueKind.String)
                    {
                        var choiceFinish = finish.GetString() ?? string.Empty;
                        if (string.IsNullOrEmpty(finishReason) ||
                            string.Equals(choiceFinish, "length", StringComparison.OrdinalIgnoreCase))
                        {
                            finishReason = choiceFinish;
                        }
                    }
                    if (string.IsNullOrWhiteSpace(content) &&
                        choice.TryGetProperty("message", out var messageElement) &&
                        messageElement.ValueKind == JsonValueKind.Object &&
                        messageElement.TryGetProperty("content", out var contentElement) &&
                        contentElement.ValueKind == JsonValueKind.String)
                    {
                        content = contentElement.GetString() ?? string.Empty;
                    }
                }
            }
            else
            {
                if (!root.TryGetProperty("choices", out var choices) ||
                    choices.ValueKind != JsonValueKind.Array || choices.GetArrayLength() == 0)
                {
                    return (false, string.Empty, "AI 服务返回内容为空");
                }
                var choice = choices[0];
                if (choice.TryGetProperty("finish_reason", out var finish) && finish.ValueKind == JsonValueKind.String)
                {
                    finishReason = finish.GetString() ?? string.Empty;
                }
                if (choice.TryGetProperty("message", out var messageElement) &&
                    messageElement.ValueKind == JsonValueKind.Object &&
                    messageElement.TryGetProperty("content", out var contentElement))
                {
                    if (contentElement.ValueKind == JsonValueKind.String)
                    {
                        content = contentElement.GetString() ?? string.Empty;
                    }
                    else if (contentElement.ValueKind == JsonValueKind.Array)
                    {
                        var builder = new StringBuilder();
                        foreach (var part in contentElement.EnumerateArray())
                        {
                            if (part.ValueKind == JsonValueKind.Object &&
                                part.TryGetProperty("text", out var partText) &&
                                partText.ValueKind == JsonValueKind.String)
                            {
                                builder.Append(partText.GetString());
                            }
                        }
                        content = builder.ToString();
                    }
                }
            }
        }
        catch (JsonException)
        {
            return (false, string.Empty, "AI 服务返回格式无法解析");
        }

        var wasTruncated = string.Equals(finishReason, "length", StringComparison.OrdinalIgnoreCase) ||
                           string.Equals(finishReason, "max_tokens", StringComparison.OrdinalIgnoreCase) ||
                           string.Equals(finishReason, "max_output_tokens", StringComparison.OrdinalIgnoreCase);
        if (wasTruncated)
        {
            return (false, string.Empty, "AI 响应被截断，请重试");
        }
        if (string.IsNullOrWhiteSpace(content))
        {
            return (false, string.Empty, "AI 未返回建议，请重试");
        }
        return (true, content, string.Empty);
    }

    private static string BuildSmartCollectionPrompt()
    {
        return "你是智能收藏规则助手。请把用户的自然语言描述转换为合法的智能收藏 JSON，并且必须依据用户提供的本地媒体库数据。只返回 JSON 对象，不要 Markdown 代码块或额外文字。\n" +
               "字段语义（非常重要）：\n" +
               "- genres = 流派/题材。成人影片的题材（如 NTR、黑人、人妻、中出内射、出轨等）通常存放在 genres，不在 tags。\n" +
               "- tags = Emby 标签，不是流派。默认不要生成 tags（标签）条件；题材/主题召回只用电影标题、电视剧/动漫标题、单集标题、简介、流派。只有用户明确要求「按标签/tag 筛选」时才允许使用 tags。\n" +
               "- actors = 演员姓名，只能填写本地数据中真实存在的演员名；不要凭常识编造或列出著名演员。\n" +
               "- directors = 导演；studios = 片商/工作室；country = 国家/地区；movieName = 电影标题；series = 电视剧/动漫标题；episodeName = 单集标题；overview/path 等为简介/路径文本字段。不要使用通用 name 字段（已停用）。\n" +
               "- 数字: year(年份), rating(社区评分), criticRating, userRating, runtime(时长分钟), resolutionWidth, resolutionHeight, bitrate, season, episode, playCount；日期: releaseDate, dateCreated, dateModified, lastPlayed（YYYY-MM-DD）；布尔: played, favorite。\n" +
               "可用操作符 op：\n" +
               "- 字符串/列表: contains, notcontains, equals, notequals, startswith, endswith, isempty, isnotempty, regex, notregex\n" +
               "- 数字: equals, notequals, gt, gte, lt, lte, between（value=下限, value2=上限）\n" +
               "- 日期: before, after, equals, notequals, between（value=开始, value2=结束）\n" +
               "- 布尔: istrue, isfalse（无需 value）\n" +
               "可用 orderBy: releaseDateDesc, releaseDateAsc, dateCreatedDesc, dateCreated, name, nameDesc, ratingDesc, random\n" +
               "可用 shufflePeriod: none, daily, weekly, monthly\n" +
               "输出 JSON 结构：{\"name\":\"收藏名称\",\"rules\":{\"match\":\"any\",\"children\":[{\"field\":\"movieName\",\"op\":\"contains\",\"value\":\"关键词\"},{\"field\":\"series\",\"op\":\"contains\",\"value\":\"关键词\"},{\"field\":\"episodeName\",\"op\":\"contains\",\"value\":\"关键词\"},{\"field\":\"overview\",\"op\":\"contains\",\"value\":\"关键词\"},{\"field\":\"genres\",\"op\":\"contains\",\"value\":\"本地流派名\"}]},\"orderBy\":\"releaseDateDesc\",\"shufflePeriod\":\"none\",\"hasLimit\":false,\"maxItems\":0}\n" +
               "rules 节点可以是条件 {\"field\":\"\",\"op\":\"\",\"value\":\"\",\"value2\":\"\"}，也可以是分组 {\"match\":\"all\" 或 \"any\",\"children\":[...]}。\n" +
               "必须遵守的规则：\n" +
               "1. actors/directors/studios/country 只能使用本地数据中真实存在的值，禁止编造；本地没有匹配演员时绝对不要列出著名演员。\n" +
               "2. 用户说「类型/题材」时，先查本地 genres：如果本地 genres 有对应值（例如 NTR、黑人、人妻），必须包含 genres contains 该值，不要用 tags 代替。\n" +
               "3. 如果用户想看某类演员（例如黑人男演员、黑人主角），先查本地 actors：如果本地没有匹配的演员姓名，改用本地 genres 中对应题材（如 黑人）；必要时用 match any 组合 genres contains 黑人 与用户允许的标题字段（按 3.1）和 overview 关键词。\n" +
               "3.1 标题字段必须按用户明确提到的类型选择，不要把所有标题字段都堆上：用户说「电影/影片/片子」时只用 movieName，不要生成 series/episodeName；用户说「电视剧/剧集/连续剧/动漫/番剧/综艺/纪录片」时只用 series，不要生成 movieName/episodeName；用户没有说明类型时默认只用 movieName + series，不要生成 episodeName；只有用户明确提到「单集/分集/集标题/某一集/第X集/episode」时才使用 episodeName（同时提到多类才同时使用对应字段）。\n" +
               "4. 成人影片中演员常常没有署名，题材/特征往往体现在 genres、标题或简介里；不要只依赖单一字段。\n" +
               "5. 题材/主题/情节类需求（例如春药、NTR、黑人、人妻、催眠等）先判断本地 genres 是否已有直接对应值：\n" +
               "   a) 若本地 genres 有直接对应值（例如 NTR、黑人、人妻）：以 genres contains 该值为核心，再用 match=any 加上同一概念在标题/overview 中的常见写法（如 NTR 加 寝取/寝取られ/NTR；黑人加 黒人/BBC/BBP/黑人）；标题字段必须按 3.1 选择：电影只用 movieName，电视剧/动漫只用 series，未指定类型默认 movieName + series，只有明确提到单集才使用 episodeName；不要扩展到语义更宽的题材（NTR 不要加 不倫/浮気/出轨/戴绿帽；除非用户明确提到）。\n" +
               "   b) 若本地 genres 只有近似/相关值或没有直接对应（例如春药只找到 药物）：必须生成 match=any 的多字段分组，覆盖标题、overview（简介）、genres（流派）；标题字段按 3.1 选择（电影只用 movieName，电视剧/动漫只用 series，未指定类型默认 movieName + series，只有明确提到单集才使用 episodeName）；不要添加 tags（标签）条件；关键词要同时考虑简体、繁体、日文写法、英文以及同义词/近义词（例如春药可考虑 媚薬/媚药/媚藥/春药/催情/药物 等），并以本地文本相关词中的实际写法为准。通常生成 8-20 条条件。\n" +
               "6. 如果本地数据提供了「本地标题/简介中与用户描述字符相关的实际用词」，必须优先采用其中的原文写法（例如本地有 媚薬(120) 就要用 媚薬），再补充其他常见同义词/繁简体/日文写法；genres 使用本地完整流派名。不要为了兜底添加 tags 条件。\n" +
               "7. 只有当用户明确说「只要某流派/只看某类型」时才使用单一流派精确条件；否则题材类需求不要只写一个流派。\n" +
               "8. 只有用户明确指定文件夹/路径时才加 path 条件；需要按剧名筛选时使用 series；不要随意用 path 限制媒体库。\n" +
               "8.1 不要重复添加相同的 field+op+value 条件；如果已经用 regex 覆盖多个关键词，可减少重复条目；每条条件都必须与用户描述语义等价，不要随意扩大范围。\n" +
               "9. 严格使用上述 field/op/orderBy/shufflePeriod 值；数字不带单位；日期用 YYYY-MM-DD。\n" +
               "10. 「全部满足/并且/而且/同时」用 match all；「任一/或者/至少一个」用 match any；混合逻辑用嵌套分组。\n" +
               "11. 数量上限（最多/前 N 部/只要 N 个）设置 hasLimit=true 和 maxItems=N；否则 hasLimit=false, maxItems=0。\n" +
               "12. 用户提到排序时设置 orderBy；提到随机/每天随机/每周随机设置 shufflePeriod，否则 none。\n" +
               "13. 「未看/没看过」用 played isfalse；「已看」用 played istrue；「收藏/喜欢/标记」用 favorite istrue；「评分高于/大于」用 rating gt/gte；「某年以后/以来」用 year gte；「时长超过/小于」用 runtime gt/lt。\n" +
               "14. 优先能命中本地库的规则；不要为了显得复杂而堆砌与语义无关的条件，但题材类需求不要遗漏用户允许的标题字段/简介/流派的多字段覆盖（按 3.1）。\n" +
               "15. 用户说「合集/收藏夹/收藏/列表」时通常是在描述收藏夹本身，不要把本地流派「合集」当成筛选条件；只有用户明确想看合集类影片时才使用 genres contains 合集。\n" +
               "16. 用户说「电影/影片/片子/视频」时，规则必须限定 mediaType equals Movie，并且标题条件只使用 movieName，绝对不要生成 series 或 episodeName 条件；如果主题条件本身是 match=any 分组，外层用 match=all 包住 mediaType equals Movie 和主题分组，避免把电视剧/剧集一起选进来。用户说「电视剧/剧集/连续剧/动漫/番剧/综艺/纪录片」时用 mediaType equals Series（不要用 Episode，智能收藏会把匹配到的单集归并到整部剧），标题条件只使用 series，不要生成 movieName 或 episodeName 条件（除非用户明确提到单集/某一集/第X集等）。用户没有说明媒体类型时默认同时覆盖 movieName + series，不要生成 episodeName；只有用户明确提到「单集/分集/集标题/某一集/第X集/episode」时才使用 episodeName；不要把电影和电视剧混在一起。\n" +
               "17. 如果提供了当前规则且用户说「再加/改成/去掉/把……改为」，请基于当前规则修改并返回完整的新规则；如果用户没有要求改名称，保留当前名称；如果当前名称为空，生成简短中文名称。\n" +
               "18. 只输出 JSON，不要解释。";
    }

    private static bool TryGetJsonProperty(JsonElement element, string name, out JsonElement value)
    {
        if (element.ValueKind == JsonValueKind.Object)
        {
            foreach (var property in element.EnumerateObject())
            {
                if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase))
                {
                    value = property.Value;
                    return true;
                }
            }
        }
        value = default;
        return false;
    }

    private static string CanonicalSmartField(string field)
    {
        if (string.IsNullOrWhiteSpace(field))
        {
            return null;
        }
        foreach (var key in SmartFieldKinds.Keys)
        {
            if (string.Equals(key, field.Trim(), StringComparison.OrdinalIgnoreCase))
            {
                return key;
            }
        }
        return null;
    }

    private static string NormalizeSmartOp(string kind, string opRaw)
    {
        var op = (opRaw ?? string.Empty).Trim().ToLowerInvariant();
        string[] allowed;
        if (kind == "bool")
        {
            allowed = new[] { "istrue", "isfalse" };
        }
        else if (kind == "number")
        {
            allowed = new[] { "equals", "notequals", "gt", "gte", "lt", "lte", "between" };
        }
        else if (kind == "date")
        {
            allowed = new[] { "before", "after", "equals", "notequals", "between" };
        }
        else
        {
            allowed = new[] { "contains", "notcontains", "equals", "notequals", "startswith", "endswith", "isempty", "isnotempty", "regex", "notregex" };
        }
        return allowed.Contains(op) ? op : null;
    }

    private static bool TryNormalizeSmartDate(string raw, out string normalized)
    {
        normalized = string.Empty;
        if (string.IsNullOrWhiteSpace(raw))
        {
            return false;
        }
        if (DateTime.TryParse(raw.Trim(), CultureInfo.InvariantCulture, DateTimeStyles.AllowWhiteSpaces, out var date))
        {
            normalized = date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
            return true;
        }
        return false;
    }

    private static bool SmartRuleOutputHasField(object node, string field)
    {
        if (node is Dictionary<string, object> dict)
        {
            if (dict.TryGetValue("children", out var childrenValue) && childrenValue is IEnumerable<object> children)
            {
                return children.Any(child => SmartRuleOutputHasField(child, field));
            }
            if (dict.TryGetValue("field", out var fieldValue) &&
                string.Equals(Convert.ToString(fieldValue, CultureInfo.InvariantCulture), field, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }
        return false;
    }

    private static object EnsureMediaType(object rules, string mediaType)
    {
        var leaf = new Dictionary<string, object>
        {
            ["field"] = "mediaType",
            ["op"] = "equals",
            ["value"] = mediaType,
            ["value2"] = ""
        };
        if (rules is Dictionary<string, object> dict &&
            dict.TryGetValue("children", out var childrenValue) &&
            childrenValue is List<object> children)
        {
            var match = dict.TryGetValue("match", out var matchValue)
                ? Convert.ToString(matchValue, CultureInfo.InvariantCulture)
                : "all";
            if (string.Equals(match, "all", StringComparison.OrdinalIgnoreCase))
            {
                children.Insert(0, leaf);
                return dict;
            }
        }
        return new Dictionary<string, object>
        {
            ["match"] = "all",
            ["children"] = new List<object> { leaf, rules }
        };
    }

    private static object StripSmartRuleField(object node, string field)
    {
        if (node is Dictionary<string, object> dict)
        {
            if (dict.TryGetValue("children", out var childrenValue) && childrenValue is IEnumerable<object> children)
            {
                var kept = new List<object>();
                foreach (var child in children)
                {
                    var cleaned = StripSmartRuleField(child, field);
                    if (cleaned != null)
                    {
                        kept.Add(cleaned);
                    }
                }
                if (kept.Count == 0)
                {
                    return null;
                }
                dict["children"] = kept;
                return dict;
            }
            if (dict.TryGetValue("field", out var fieldValue) &&
                string.Equals(Convert.ToString(fieldValue, CultureInfo.InvariantCulture), field, StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }
            return dict;
        }
        return node;
    }

    private static Dictionary<string, object> StripSmartRuleFields(object node, IEnumerable<string> fields)
    {
        var fieldSet = new HashSet<string>(fields ?? Enumerable.Empty<string>(), StringComparer.OrdinalIgnoreCase);
        if (node is not Dictionary<string, object> dict)
        {
            return null;
        }
        if (dict.TryGetValue("children", out var childrenValue) && childrenValue is IEnumerable<object> children)
        {
            var kept = new List<object>();
            foreach (var child in children)
            {
                var cleaned = StripSmartRuleFields(child, fieldSet);
                if (cleaned != null)
                {
                    kept.Add(cleaned);
                }
            }
            if (kept.Count == 0)
            {
                return null;
            }
            dict["children"] = kept;
            return dict;
        }
        if (dict.TryGetValue("field", out var fieldValue) &&
            fieldSet.Contains(Convert.ToString(fieldValue, CultureInfo.InvariantCulture) ?? string.Empty))
        {
            return null;
        }
        return dict;
    }

    private static string SmartRuleOutputKey(object node)
    {
        if (node is Dictionary<string, object> dict)
        {
            if (dict.TryGetValue("children", out var childrenValue) && childrenValue is IEnumerable<object> children)
            {
                var match = dict.TryGetValue("match", out var matchValue) ? Convert.ToString(matchValue, CultureInfo.InvariantCulture) : "all";
                return "G|" + match + "|" + string.Join("&", children.Select(SmartRuleOutputKey));
            }
            return "L|" + (dict.TryGetValue("field", out var f) ? Convert.ToString(f, CultureInfo.InvariantCulture) : "") +
                "|" + (dict.TryGetValue("op", out var o) ? Convert.ToString(o, CultureInfo.InvariantCulture) : "") +
                "|" + (dict.TryGetValue("value", out var v) ? Convert.ToString(v, CultureInfo.InvariantCulture) : "") +
                "|" + (dict.TryGetValue("value2", out var v2) ? Convert.ToString(v2, CultureInfo.InvariantCulture) : "");
        }
        return Convert.ToString(node, CultureInfo.InvariantCulture) ?? string.Empty;
    }

    private static bool SmartRuleNodeHasNegativeOp(object node)
    {
        if (node is IDictionary<string, object> dict)
        {
            if (dict.TryGetValue("children", out var childrenObj) && childrenObj is IEnumerable<object> children)
            {
                return children.Any(SmartRuleNodeHasNegativeOp);
            }
            if (dict.TryGetValue("op", out var opObj))
            {
                var op = (Convert.ToString(opObj, CultureInfo.InvariantCulture) ?? string.Empty).Trim().ToLowerInvariant();
                return op == "notcontains" || op == "notequals" || op == "notregex" || op == "isfalse";
            }
        }
        return false;
    }

    private static object NormalizeSmartRuleForOutput(JsonElement element, int depth, SmartLibrarySnapshot snapshot, ref string error)
    {
        if (depth > 6)
        {
            error = "AI 生成的规则嵌套过深";
            return null;
        }
        if (element.ValueKind != JsonValueKind.Object)
        {
            error = "AI 生成的规则节点无效";
            return null;
        }
        if (TryGetJsonProperty(element, "match", out _) || TryGetJsonProperty(element, "children", out _))
        {
            var match = string.Equals(ReadJsonString(element, "match").Trim(), "any", StringComparison.OrdinalIgnoreCase) ? "any" : "all";
            if (!TryGetJsonProperty(element, "children", out var childrenElement) ||
                childrenElement.ValueKind != JsonValueKind.Array)
            {
                error = "AI 生成的分组缺少 children";
                return null;
            }
            var children = new List<object>();
            foreach (var child in childrenElement.EnumerateArray())
            {
                var normalized = NormalizeSmartRuleForOutput(child, depth + 1, snapshot, ref error);
                if (!string.IsNullOrEmpty(error))
                {
                    return null;
                }
                children.Add(normalized);
            }
            var uniqueChildren = new List<object>();
            var seenKeys = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (var child in children)
            {
                var key = SmartRuleOutputKey(child);
                if (seenKeys.Add(key))
                {
                    uniqueChildren.Add(child);
                }
            }
            if (uniqueChildren.Count == 0)
            {
                error = "AI 生成的分组没有条件";
                return null;
            }
            if (uniqueChildren.Count > 50)
            {
                error = "AI 生成的条件过多";
                return null;
            }
            if (match == "any" && uniqueChildren.Any(SmartRuleNodeHasNegativeOp))
            {
                error = "match=any 分组不能使用否定条件（notcontains/notequals/notregex/isfalse），请改用 match=all 或正向条件";
                return null;
            }
            return new Dictionary<string, object>
            {
                ["match"] = match,
                ["children"] = uniqueChildren
            };
        }

        var fieldRaw = ReadJsonString(element, "field").Trim();
        var field = CanonicalSmartField(fieldRaw);
        if (field == null)
        {
            error = "AI 返回了未知字段：" + TrimForMessage(fieldRaw);
            return null;
        }
        var kind = SmartFieldKinds[field];
        var opRaw = ReadJsonString(element, "op").Trim();
        var op = NormalizeSmartOp(kind, opRaw);
        if (op == null)
        {
            error = "AI 返回了无效操作符：" + TrimForMessage(opRaw);
            return null;
        }
        var value = ReadJsonString(element, "value").Trim();
        var value2 = ReadJsonString(element, "value2").Trim();
        if (op == "regex" || op == "notregex")
        {
            try
            {
                _ = new Regex(value, RegexOptions.None, TimeSpan.FromMilliseconds(200));
            }
            catch (ArgumentException)
            {
                error = "AI 返回了无效正则：" + TrimForMessage(value);
                return null;
            }
        }
        if (kind == "list" && op != "isempty" && op != "isnotempty")
        {
            if (string.IsNullOrWhiteSpace(value))
            {
                error = "AI 返回的条件缺少值";
                return null;
            }
            var localValues = snapshot?.GetFieldValues(field);
            var strictLocal = field == "actors" || field == "directors" || field == "studios" || field == "country";
            if (strictLocal)
            {
                if (localValues == null || localValues.Count == 0)
                {
                    error = "本地媒体库没有 " + field + " 数据，无法生成该条件";
                    return null;
                }
                var matchedPair = localValues.FirstOrDefault(pair => ListValueMatches(pair.Key, op, value));
                if (matchedPair.Key == null)
                {
                    error = "AI 使用了本地库不存在的 " + field + " 值：" + TrimForMessage(value);
                    return null;
                }
                if (op == "equals" || op == "notequals" || op == "contains" || op == "notcontains")
                {
                    value = matchedPair.Key;
                }
            }
            else if (localValues != null)
            {
                // genres/tags 允许同义词作为关键词兜底；若恰好命中本地值则规范成库内写法。
                var matchedPair = localValues.FirstOrDefault(pair => ListValueMatches(pair.Key, op, value));
                if (matchedPair.Key != null &&
                    (op == "equals" || op == "notequals" || op == "contains" || op == "notcontains"))
                {
                    value = matchedPair.Key;
                }
            }
        }
        if (kind == "bool" || op == "isempty" || op == "isnotempty")
        {
            value = string.Empty;
            value2 = string.Empty;
        }
        else if (kind == "number")
        {
            if (!double.TryParse(value, NumberStyles.Float, CultureInfo.InvariantCulture, out _))
            {
                error = "AI 返回了无效数字：" + TrimForMessage(value);
                return null;
            }
            if (op == "between")
            {
                if (!double.TryParse(value2, NumberStyles.Float, CultureInfo.InvariantCulture, out _))
                {
                    error = "AI 返回了无效数字区间";
                    return null;
                }
            }
            else
            {
                value2 = string.Empty;
            }
        }
        else if (kind == "date")
        {
            if (!TryNormalizeSmartDate(value, out var normalizedDate))
            {
                error = "AI 返回了无效日期：" + TrimForMessage(value);
                return null;
            }
            value = normalizedDate;
            if (op == "between")
            {
                if (!TryNormalizeSmartDate(value2, out var normalizedDate2))
                {
                    error = "AI 返回了无效日期区间";
                    return null;
                }
                value2 = normalizedDate2;
            }
            else
            {
                value2 = string.Empty;
            }
        }
        else
        {
            if (string.IsNullOrWhiteSpace(value))
            {
                error = "AI 返回的条件缺少值";
                return null;
            }
            value2 = string.Empty;
        }

        return new Dictionary<string, object>
        {
            ["field"] = field,
            ["op"] = op,
            ["value"] = value,
            ["value2"] = value2
        };
    }

    private static string NormalizeSmartOrder(string raw)
    {
        var value = (raw ?? string.Empty).Trim();
        return !string.IsNullOrEmpty(value) && SmartOrders.TryGetValue(value, out var order) ? order : string.Empty;
    }

    private static string NormalizeSmartShuffle(string raw)
    {
        var value = (raw ?? string.Empty).Trim();
        return !string.IsNullOrEmpty(value) && SmartShuffles.TryGetValue(value, out var shuffle) ? shuffle : string.Empty;
    }

    private static string BuildGenreSuggestionPrompt(List<string> candidates)
    {
        return "你是成人影片流派归一化助手。请判断来源流派原文与内置流派的关系，并只返回一个 JSON 对象。\n" +
               "内置流派候选（只能从中选择）：" + string.Join("、", candidates) + "\n\n" +
               "规则：\n" +
               "1. 若候选中有语义相同或最接近的流派，返回 {\"action\":\"merge\",\"tag\":\"候选中的流派名\",\"reason\":\"不超过20字的理由\"}。tag 必须与候选列表完全一致。\n" +
               "2. 若没有合适候选，但来源是有效的影片特征/题材标签，返回 {\"action\":\"custom\",\"tag\":\"简洁中文自定义标签\",\"reason\":\"不超过20字的理由\"}。\n" +
               "3. 若来源是片商名、系列名、番号前缀、演员名、无意义或不应作为流派的内容，返回 {\"action\":\"discard\",\"tag\":\"\",\"reason\":\"不超过20字的理由\"}。\n" +
               "4. 优先使用内置流派；不确定时选择 discard，不要硬套。\n" +
               "只输出 JSON，不要 Markdown 代码块或额外文字。";
    }

    private static string ExtractJsonObject(string content)
    {
        if (string.IsNullOrWhiteSpace(content))
        {
            return string.Empty;
        }
        var text = content.Trim();
        if (text.StartsWith("```", StringComparison.Ordinal))
        {
            var newline = text.IndexOf('\n');
            if (newline >= 0)
            {
                text = text.Substring(newline + 1);
            }
            var fence = text.LastIndexOf("```", StringComparison.Ordinal);
            if (fence >= 0)
            {
                text = text.Substring(0, fence);
            }
            text = text.Trim();
        }
        var start = -1;
        var depth = 0;
        var inString = false;
        var escaped = false;
        for (var i = 0; i < text.Length; i++)
        {
            var ch = text[i];
            if (inString)
            {
                if (escaped)
                {
                    escaped = false;
                }
                else if (ch == '\\')
                {
                    escaped = true;
                }
                else if (ch == '"')
                {
                    inString = false;
                }
                continue;
            }
            if (ch == '"')
            {
                inString = true;
                continue;
            }
            if (ch == '{')
            {
                if (depth == 0)
                {
                    start = i;
                }
                depth++;
            }
            else if (ch == '}' && depth > 0)
            {
                depth--;
                if (depth == 0 && start >= 0)
                {
                    return text.Substring(start, i - start + 1);
                }
            }
        }
        if (start >= 0)
        {
            return text.Substring(start);
        }
        return text;
    }

    private static string ReadJsonString(JsonElement element, string name)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            return string.Empty;
        }
        foreach (var property in element.EnumerateObject())
        {
            if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase))
            {
                if (property.Value.ValueKind == JsonValueKind.String)
                {
                    return property.Value.GetString() ?? string.Empty;
                }
                if (property.Value.ValueKind == JsonValueKind.Number ||
                    property.Value.ValueKind == JsonValueKind.True ||
                    property.Value.ValueKind == JsonValueKind.False)
                {
                    return property.Value.GetRawText();
                }
                return string.Empty;
            }
        }
        return string.Empty;
    }

    private static string CleanAiGenreTag(string tag)
    {
        var text = (tag ?? string.Empty).Trim().Trim('"', '\'', '“', '”', '「', '」');
        text = string.Join(" ", text.Split(new[] { ' ', '\t', '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries));
        if (text.Length == 0 || text.Length > 40)
        {
            return string.Empty;
        }
        foreach (var ch in text)
        {
            if (ch < 0x20 || ch == 0x7f || ch == '<' || ch == '>' || ch == '&' || ch == '"')
            {
                return string.Empty;
            }
        }
        return text;
    }

    private static string TrimForMessage(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return "空响应";
        }
        var value = Regex.Replace(text, "<[^>]*>", " ");
        value = Regex.Replace(value, @"(?i)\bsk-[A-Za-z0-9_-]{4,}\b", "sk-***");
        value = Regex.Replace(value, @"(?i)\bBearer\s+[A-Za-z0-9._~+/=-]+", "Bearer ***");
        value = Regex.Replace(value, @"(?i)\b(api[_-]?key|token|secret)\s*[:=]\s*[^\s,;]+", "$1=***");
        value = Regex.Replace(value, @"https?://[^\s""']+", "[url]");
        var builder = new StringBuilder();
        foreach (var ch in value)
        {
            if (char.IsControl(ch))
            {
                if (ch == '\r' || ch == '\n' || ch == '\t')
                {
                    builder.Append(' ');
                }
                continue;
            }
            builder.Append(ch);
        }
        value = Regex.Replace(builder.ToString(), "\\s+", " ").Trim();
        if (value.Length == 0)
        {
            return "空响应";
        }
        return value.Length > 180 ? value.Substring(0, 180) + "…" : value;
    }

    private static string SanitizePromptText(string text, int maxLength)
    {
        if (string.IsNullOrEmpty(text))
        {
            return string.Empty;
        }
        var builder = new StringBuilder(Math.Min(text.Length, maxLength));
        for (var i = 0; i < text.Length && builder.Length < maxLength; i++)
        {
            var ch = text[i];
            if (char.IsHighSurrogate(ch))
            {
                if (i + 1 < text.Length && char.IsLowSurrogate(text[i + 1]))
                {
                    builder.Append(ch);
                    builder.Append(text[++i]);
                }
                continue;
            }
            if (char.IsLowSurrogate(ch) || char.IsControl(ch))
            {
                continue;
            }
            builder.Append(ch);
        }
        return builder.ToString().Trim();
    }

    private static void SaveConfiguration()
    {
        try
        {
            var plugin = Plugin.Instance;
            if (plugin?.Configuration != null)
            {
                plugin.UpdateConfiguration(plugin.Configuration);
            }
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("保存演员映射配置失败: " + exception.Message);
        }
    }
}
#endif
