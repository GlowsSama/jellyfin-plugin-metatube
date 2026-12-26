#if __EMBY__
using System.Globalization;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
using MediaBrowser.Controller.Net;
using MediaBrowser.Model.Entities;
using MediaBrowser.Model.Services;
using Jellyfin.Plugin.MetaTube.Configuration;

namespace Jellyfin.Plugin.MetaTube.ActorTools;

[Route("/MetaTube/actors", "GET")]
public class GetActorListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string Search { get; set; }
    public bool OnlyMissingImage { get; set; }
    public bool ActressOnly { get; set; }
    public string Role { get; set; }
    public int StartIndex { get; set; }
    public int Limit { get; set; } = 48;
    public bool Refresh { get; set; }
    public string ParentId { get; set; }
    public string Sort { get; set; }
}

[Route("/MetaTube/library/genres", "GET")]
public class GetLibraryGenreListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ParentId { get; set; }
    public bool Refresh { get; set; }
}

[Route("/MetaTube/library/genres/sync", "POST")]
public class SyncLibraryGenresRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ParentId { get; set; }
    public bool DryRun { get; set; }
}

[Route("/MetaTube/library/meta-items", "GET")]
public class GetLibraryMetaItemsRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string Kind { get; set; }
    public string Value { get; set; }
    public string Values { get; set; }
    public string ParentId { get; set; }
    public int StartIndex { get; set; }
    public int Limit { get; set; } = 120;
}

[Route("/MetaTube/library/tags", "GET")]
public class GetLibraryTagListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public string ParentId { get; set; }
    public bool Refresh { get; set; }
}

[Route("/MetaTube/library/cache/status", "GET")]
public class GetLibraryCacheStatusRequest : IReturn<object>
{
}

[Route("/MetaTube/library/cache/refresh", "POST")]
public class RefreshLibraryCacheRequest : IReturn<object>
{
    public bool Sync { get; set; }
}

[Route("/MetaTube/persons", "GET")]
public class GetPersonListRequest : IReturn<object>
{
    public string UserId { get; set; }
    public bool ActressOnly { get; set; }
    public bool Refresh { get; set; }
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

    private static readonly string[] TrustedStillPrefixes =
    {
        "https://raw.githubusercontent.com/li-peifeng/Jalbum/main/Content/",
        "https://raw.githubusercontent.com/li-peifeng/Jalbum/master/Content/",
        "https://github.com/li-peifeng/Jalbum/raw/main/Content/",
        "https://raw.githubusercontent.com/li-peifeng/gfriends/main/Content/",
        "https://raw.githubusercontent.com/gfriends/gfriends/master/Content/",
        "https://raw.githubusercontent.com/gfriends/gfriends/main/Content/"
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

    public object Get(GetActorListRequest request)
    {
        try
        {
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
                actors = LoadRoleFilteredActors(libraryManager, user, parentId, roleParam, request?.Refresh == true);
            }
            else if (request != null && request.Refresh)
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
            if (!isRoleMode && request?.ActressOnly == true)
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

            if (request?.OnlyMissingImage == true)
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

            var limit = request != null && request.Limit > 0 ? request.Limit : 48;
            var start = request != null && request.StartIndex > 0 ? request.StartIndex : 0;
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
                role = isRoleMode ? roleParam : (request?.ActressOnly == true ? "actress" : "actorOnly"),
                startIndex = start,
                items = page
            };
        }
        catch (Exception exception)
        {
            ActorRuntime.WriteLog("获取演员列表失败: " + exception);
            return new { error = exception.Message };
        }
    }

    public object Get(GetPersonListRequest request)
    {
        try
        {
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
            if (request?.Refresh == true)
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

            var actressOnly = request?.ActressOnly == true;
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
            return new { error = exception.Message };
        }
    }

    public object Post(RefreshActorMappingRequest request)
    {
        try
        {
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
                message = result.Message
            };
        }
        catch (Exception exception)
        {
            return new { ok = false, message = exception.Message };
        }
    }

    public object Get(GetActorMappingRequest request)
    {
        try
        {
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
            return new { found = false, error = exception.Message };
        }
    }

    public object Post(RenameActorRequest request)
    {
        try
        {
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
            return new { ok = false, message = exception.Message };
        }
    }

    public object Post(UpdateActorAliasesRequest request)
    {
        try
        {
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
            return new { ok = false, message = exception.Message };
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
            return new { error = exception.Message };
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
            if (request?.Refresh != true && LibraryCacheService.IsEnabled &&
                LibraryCacheService.TryGetGenres(cacheKey, out var cachedGenres))
            {
                genres = cachedGenres;
            }
            else
            {
                lock (GenreCacheLock)
                {
                    GenreCacheEntry cached;
                    if (request?.Refresh != true && GenreCache.TryGetValue(cacheKey, out cached) &&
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
            return new { error = exception.Message };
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
            var start = Math.Max(0, request?.StartIndex ?? 0);
            var limit = request?.Limit ?? 120;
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
            return new { error = exception.Message };
        }
    }

    public object Get(GetLibraryTagListRequest request)
    {
        try
        {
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
            if (request?.Refresh != true && LibraryCacheService.IsEnabled &&
                LibraryCacheService.TryGetTags(cacheKey, out var cachedTags))
            {
                tags = cachedTags;
            }
            else
            {
                lock (GenreCacheLock)
                {
                    GenreCacheEntry cached;
                    if (request?.Refresh != true && TagCache.TryGetValue(cacheKey, out cached) &&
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
            return new { error = exception.Message };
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
            return new { images = Array.Empty<string>(), source = "error", matchedName = string.Empty, error = exception.Message };
        }
    }

    public async Task<object> Get(GetActorStillImageRequest request)
    {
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

            var bytes = await response.Content.ReadAsByteArrayAsync().ConfigureAwait(false);
            if (bytes == null || bytes.Length == 0)
            {
                return new { error = "empty image" };
            }

            var contentType = response.Content.Headers.ContentType?.MediaType ?? "image/jpeg";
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
            return new { error = exception.Message };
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
        return TrustedStillPrefixes.Any(prefix =>
            trimmed.StartsWith(prefix, StringComparison.OrdinalIgnoreCase));
    }

    public object Get(GetLibraryCacheStatusRequest request)
    {
        try
        {
            return LibraryCacheService.GetStatus();
        }
        catch (Exception exception)
        {
            return new { error = exception.Message };
        }
    }

    public object Post(RefreshLibraryCacheRequest request)
    {
        try
        {
            if (request?.Sync == true)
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
            return new { error = exception.Message };
        }
    }

    public async Task<object> Post(SyncLibraryGenresRequest request)
    {
        try
        {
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
            var dryRun = request?.DryRun == true;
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
                        Jellyfin.Plugin.MetaTube.ScheduledTasks.JavDbMetadataEventSuppressor.Suppress(item.Id, TimeSpan.FromSeconds(45));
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
            return new { error = exception.Message };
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
