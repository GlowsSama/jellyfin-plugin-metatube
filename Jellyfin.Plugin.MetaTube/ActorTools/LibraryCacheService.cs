#if __EMBY__
using System.Globalization;
using System.Text.Json;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
using MediaBrowser.Model.Entities;

namespace Jellyfin.Plugin.MetaTube.ActorTools;

internal sealed class LibraryCacheSnapshot
{
    public DateTime UpdatedAtUtc { get; set; }
    public Dictionary<string, List<ActorEntry>> Actors { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<ActorEntry>> RoleActors { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<GenreEntry>> Genres { get; set; } = new(StringComparer.OrdinalIgnoreCase);
    public Dictionary<string, List<GenreEntry>> Tags { get; set; } = new(StringComparer.OrdinalIgnoreCase);
}

/// <summary>
/// 媒体库演员 / 流派 / 标签的本地快照缓存。
/// 启动、每 6 小时、媒体新增时在后台刷新，打开媒体库标签页时直接读取本地快照。
/// </summary>
internal static class LibraryCacheService
{
    private const string CacheFileName = "metatube-library-cache.json";
    public static readonly TimeSpan MaxSnapshotAge = TimeSpan.FromHours(6);
    private static readonly object Gate = new();
    private static readonly object DebounceGate = new();
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        WriteIndented = false
    };

    private static string _filePath = string.Empty;
    private static Action<string> _log;
    private static LibraryCacheSnapshot _snapshot = new();
    private static bool _loaded;
    private static int _refreshing;
    private static int _refreshAgain;
    private static bool _wasEnabled;
    private static Timer _timer;
    private static Timer _debounceTimer;

    private sealed class KeyAccumulator
    {
        public Dictionary<string, int> ActorCounts { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, long> ActorUpdated { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, Dictionary<string, int>> PlaysByUser { get; } =
            new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> GenreCounts { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> TagCounts { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> RoleFlags { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> RoleActorCount { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> RoleDirectorCount { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> RoleStaffCount { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, int> RoleAllCount { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, long> RoleUpdated { get; } = new(StringComparer.OrdinalIgnoreCase);
        public Dictionary<string, Dictionary<string, int>> RolePlaysByUser { get; } =
            new(StringComparer.OrdinalIgnoreCase);

        public void AddRolePlays(string userId, string name, int plays)
        {
            if (plays <= 0 || string.IsNullOrEmpty(userId) || string.IsNullOrEmpty(name))
            {
                return;
            }

            if (!RolePlaysByUser.TryGetValue(userId, out var map))
            {
                map = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                RolePlaysByUser[userId] = map;
            }

            map.TryGetValue(name, out var current);
            map[name] = current + plays;
        }

        public void AddPlays(string userId, string actorName, int plays)
        {
            if (plays <= 0 || string.IsNullOrEmpty(userId) || string.IsNullOrEmpty(actorName))
            {
                return;
            }

            if (!PlaysByUser.TryGetValue(userId, out var map))
            {
                map = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                PlaysByUser[userId] = map;
            }

            map.TryGetValue(actorName, out var current);
            map[actorName] = current + plays;
        }
    }

    public static bool IsEnabled
    {
        get
        {
            try
            {
                var config = Plugin.Instance?.Configuration;
                return config != null && config.EnableLibraryCache;
            }
            catch
            {
                return false;
            }
        }
    }

    public static void Initialize(string pluginConfigurationsPath, Action<string> log)
    {
        _log = log;
        try
        {
            _filePath = string.IsNullOrWhiteSpace(pluginConfigurationsPath)
                ? string.Empty
                : Path.Combine(pluginConfigurationsPath, CacheFileName);
        }
        catch
        {
            _filePath = string.Empty;
        }

        EnsureLoaded();
    }

    public static void Start()
    {
        try
        {
            // 启动后稍等片刻再跑，避免和 Emby 启动扫描争抢资源。
            Task.Run(async () =>
            {
                for (var i = 0; i < 6; i++)
                {
                    await Task.Delay(TimeSpan.FromSeconds(5)).ConfigureAwait(false);
                    try
                    {
                        if (Plugin.Instance?.Configuration != null)
                        {
                            break;
                        }
                    }
                    catch
                    {
                    }
                }

                if (IsEnabled)
                {
                    RequestRefresh();
                }
            });

            _timer?.Dispose();
            _timer = new Timer(_ =>
            {
                try
                {
                    if (IsEnabled)
                    {
                        RequestRefresh();
                    }
                }
                catch
                {
                }
            }, null, TimeSpan.FromHours(6), TimeSpan.FromHours(6));
        }
        catch (Exception exception)
        {
            WriteLog("初始化媒体库缓存定时器失败: " + exception.Message);
        }
    }

    public static void OnConfigurationUpdated()
    {
        try
        {
            var enabled = IsEnabled;
            bool missingOrStale;
            lock (Gate)
            {
                EnsureLoadedLocked();
                missingOrStale = _snapshot == null ||
                                 _snapshot.UpdatedAtUtc == default ||
                                 _snapshot.Actors.Count == 0 ||
                                 DateTime.UtcNow - _snapshot.UpdatedAtUtc > TimeSpan.FromHours(6);
            }

            if (enabled && (!_wasEnabled || missingOrStale))
            {
                ScheduleRefresh(TimeSpan.FromSeconds(1));
            }

            _wasEnabled = enabled;
        }
        catch (Exception exception)
        {
            WriteLog("处理媒体库缓存配置变更失败: " + exception.Message);
        }
    }

    public static void OnItemAdded()
    {
        if (!IsEnabled)
        {
            return;
        }

        // 媒体扫描会短时间触发很多次 ItemAdded，合并成一次刷新。
        ScheduleRefresh(TimeSpan.FromSeconds(12));
    }

    public static void ScheduleRefresh(TimeSpan delay)
    {
        try
        {
            lock (DebounceGate)
            {
                _debounceTimer?.Dispose();
                _debounceTimer = new Timer(_ =>
                {
                    if (IsEnabled)
                    {
                        RequestRefresh();
                    }
                }, null, delay < TimeSpan.Zero ? TimeSpan.Zero : delay, Timeout.InfiniteTimeSpan);
            }
        }
        catch
        {
        }
    }

    public static void RequestRefresh()
    {
        if (!IsEnabled)
        {
            return;
        }

        if (Interlocked.Exchange(ref _refreshing, 1) == 1)
        {
            Interlocked.Exchange(ref _refreshAgain, 1);
            return;
        }

        Task.Run(() =>
        {
            try
            {
                RefreshAll();
            }
            catch (Exception exception)
            {
                WriteLog("刷新媒体库缓存失败: " + exception);
            }
            finally
            {
                Interlocked.Exchange(ref _refreshing, 0);
                if (Interlocked.Exchange(ref _refreshAgain, 0) == 1 && IsEnabled)
                {
                    RequestRefresh();
                }
            }
        });
    }

    public static object GetStatus()
    {
        EnsureLoaded();
        lock (Gate)
        {
            return new
            {
                enabled = IsEnabled,
                running = Volatile.Read(ref _refreshing) == 1,
                updatedAt = _snapshot?.UpdatedAtUtc ?? default,
                actorKeys = _snapshot?.Actors?.Count ?? 0,
                genreKeys = _snapshot?.Genres?.Count ?? 0,
                tagKeys = _snapshot?.Tags?.Count ?? 0,
                actors = _snapshot?.Actors?.Values?.Sum(list => list?.Count ?? 0) ?? 0,
                genres = _snapshot?.Genres?.Values?.Sum(list => list?.Count ?? 0) ?? 0,
                tags = _snapshot?.Tags?.Values?.Sum(list => list?.Count ?? 0) ?? 0
            };
        }
    }

    public static string CacheKey(string userId, string parentId)
    {
        var uid = (userId ?? string.Empty).Trim();
        if (Guid.TryParse(uid, out var guid))
        {
            uid = guid.ToString("N");
        }

        return uid + "|" + (parentId ?? string.Empty).Trim();
    }

    private static bool IsSnapshotFreshLocked()
    {
        return _snapshot != null &&
               _snapshot.UpdatedAtUtc != default &&
               DateTime.UtcNow - _snapshot.UpdatedAtUtc <= MaxSnapshotAge;
    }

    public static bool TryGetActors(string key, out List<ActorEntry> actors)
    {
        actors = null;
        if (string.IsNullOrWhiteSpace(key))
        {
            return false;
        }

        EnsureLoaded();
        lock (Gate)
        {
            if (IsSnapshotFreshLocked() && _snapshot.Actors != null &&
                _snapshot.Actors.TryGetValue(key, out var found) && found != null)
            {
                actors = found;
                return true;
            }
        }

        return false;
    }

    public static bool TryGetRoleActors(string key, out List<ActorEntry> actors)
    {
        actors = null;
        if (string.IsNullOrWhiteSpace(key))
        {
            return false;
        }

        EnsureLoaded();
        lock (Gate)
        {
            if (IsSnapshotFreshLocked() && _snapshot.RoleActors != null &&
                _snapshot.RoleActors.TryGetValue(key, out var found) && found != null)
            {
                actors = found;
                return true;
            }
        }

        return false;
    }

    public static bool TryGetGenres(string key, out List<GenreEntry> genres)
    {
        genres = null;
        if (string.IsNullOrWhiteSpace(key))
        {
            return false;
        }

        EnsureLoaded();
        lock (Gate)
        {
            if (IsSnapshotFreshLocked() && _snapshot.Genres != null &&
                _snapshot.Genres.TryGetValue(key, out var found) && found != null)
            {
                genres = found;
                return true;
            }
        }

        return false;
    }

    public static bool TryGetTags(string key, out List<GenreEntry> tags)
    {
        tags = null;
        if (string.IsNullOrWhiteSpace(key))
        {
            return false;
        }

        EnsureLoaded();
        lock (Gate)
        {
            if (IsSnapshotFreshLocked() && _snapshot.Tags != null &&
                _snapshot.Tags.TryGetValue(key, out var found) && found != null)
            {
                tags = found;
                return true;
            }
        }

        return false;
    }

    public static void StoreActors(string key, List<ActorEntry> actors)
    {
        if (string.IsNullOrWhiteSpace(key) || actors == null)
        {
            return;
        }

        UpdateAndSave(snapshot => snapshot.Actors[key] = actors);
    }

    public static void StoreGenres(string key, List<GenreEntry> genres)
    {
        if (string.IsNullOrWhiteSpace(key) || genres == null)
        {
            return;
        }

        UpdateAndSave(snapshot => snapshot.Genres[key] = genres);
    }

    public static void StoreTags(string key, List<GenreEntry> tags)
    {
        if (string.IsNullOrWhiteSpace(key) || tags == null)
        {
            return;
        }

        UpdateAndSave(snapshot => snapshot.Tags[key] = tags);
    }

    public static void InvalidateGenresAndTags()
    {
        lock (Gate)
        {
            if (_snapshot == null)
            {
                return;
            }
            _snapshot.Genres = new Dictionary<string, List<GenreEntry>>(StringComparer.OrdinalIgnoreCase);
            _snapshot.Tags = new Dictionary<string, List<GenreEntry>>(StringComparer.OrdinalIgnoreCase);
            _snapshot.UpdatedAtUtc = DateTime.UtcNow;
            _loaded = true;
            SaveLocked();
        }
    }

    public static bool RefreshSync()
    {
        if (!IsEnabled)
        {
            return false;
        }

        if (Interlocked.Exchange(ref _refreshing, 1) == 1)
        {
            // 已有刷新在跑：等它结束即可，不再排队第二轮，保证 Sync=true 返回时状态为 running=false。
            for (var i = 0; i < 480; i++)
            {
                Thread.Sleep(250);
                if (Volatile.Read(ref _refreshing) == 0)
                {
                    return true;
                }
            }
            return false;
        }

        try
        {
            RefreshAll();
            // 刷新期间若有新的刷新请求（例如媒体库事件），同步再跑一轮直到干净。
            while (Interlocked.Exchange(ref _refreshAgain, 0) == 1)
            {
                RefreshAll();
            }
            return true;
        }
        catch (Exception exception)
        {
            WriteLog("同步刷新媒体库缓存失败: " + exception);
            return false;
        }
        finally
        {
            Interlocked.Exchange(ref _refreshing, 0);
            if (Interlocked.Exchange(ref _refreshAgain, 0) == 1 && IsEnabled)
            {
                RequestRefresh();
            }
        }
    }

    private static void EnsureLoaded()
    {
        lock (Gate)
        {
            EnsureLoadedLocked();
        }
    }

    private static void EnsureLoadedLocked()
    {
        if (_loaded)
        {
            return;
        }

        _loaded = true;
        if (string.IsNullOrWhiteSpace(_filePath) || !File.Exists(_filePath))
        {
            _snapshot = new LibraryCacheSnapshot();
            return;
        }

        try
        {
            var json = File.ReadAllText(_filePath);
            _snapshot = JsonSerializer.Deserialize<LibraryCacheSnapshot>(json, JsonOptions) ??
                        new LibraryCacheSnapshot();
        }
        catch (Exception exception)
        {
            WriteLog("读取媒体库缓存失败: " + exception.Message);
            _snapshot = new LibraryCacheSnapshot();
        }
    }

    private static void UpdateAndSave(Action<LibraryCacheSnapshot> update)
    {
        lock (Gate)
        {
            EnsureLoadedLocked();
            _snapshot ??= new LibraryCacheSnapshot();
            update(_snapshot);
            SaveLocked();
        }
    }

    private static void SaveLocked()
    {
        if (string.IsNullOrWhiteSpace(_filePath))
        {
            return;
        }

        try
        {
            var dir = Path.GetDirectoryName(_filePath);
            if (!string.IsNullOrEmpty(dir))
            {
                Directory.CreateDirectory(dir);
            }

            var json = JsonSerializer.Serialize(_snapshot, JsonOptions);
            var tempPath = _filePath + ".tmp";
            File.WriteAllText(tempPath, json);
            File.Move(tempPath, _filePath, true);
        }
        catch (Exception exception)
        {
            WriteLog("写入媒体库缓存失败: " + exception.Message);
        }
    }

    private static void RefreshAll()
    {
        var libraryManager = ActorRuntime.LibraryManager;
        var userManager = ActorRuntime.UserManager;
        var userDataManager = ActorRuntime.UserDataManager;
        if (libraryManager == null || userManager == null)
        {
            return;
        }

        var started = DateTime.UtcNow;
        User[] users;
        try
        {
            users = userManager.Users ?? Array.Empty<User>();
        }
        catch
        {
            users = Array.Empty<User>();
        }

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
        var allItems = videoItems.Concat(seriesItems).Where(item => item != null)
            .GroupBy(item => item.InternalId).Select(g => g.First()).ToList();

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
                var name = (personItem.Name ?? string.Empty).Trim();
                if (name.Length > 0 && !personByName.ContainsKey(name))
                {
                    personByName[name] = personItem;
                }
            }
        }
        catch (Exception exception)
        {
            WriteLog("媒体库缓存 | 读取演员失败: " + exception.Message);
        }

        var genreIds = BuildIdMap(libraryManager, "Genre");
        var tagIds = BuildIdMap(libraryManager, "Tag");

        var visibleFoldersByUser = new Dictionary<string, List<BaseItem>>(StringComparer.OrdinalIgnoreCase);
        var visibleFolderIdsByUser = new Dictionary<string, HashSet<long>>(StringComparer.OrdinalIgnoreCase);
        var allAccByUser = new Dictionary<string, KeyAccumulator>(StringComparer.OrdinalIgnoreCase);
        foreach (var user in users)
        {
            if (user == null)
            {
                continue;
            }

            var uid = user.Id.ToString("N");
            var folders = ActorApiService.GetVisibleLibraryFolders(libraryManager, user) ??
                          new List<BaseItem>();
            visibleFoldersByUser[uid] = folders;
            visibleFolderIdsByUser[uid] = new HashSet<long>(folders.Select(folder => folder.InternalId));
            allAccByUser[uid] = new KeyAccumulator();
        }

        var folderAccs = new Dictionary<long, KeyAccumulator>();
        foreach (var item in allItems)
        {
            try
            {
                List<long> folderIds;
                try
                {
                    folderIds = (libraryManager.GetCollectionFolders(item) ?? Array.Empty<Folder>())
                        .Select(folder => folder.InternalId)
                        .Distinct()
                        .ToList();
                }
                catch
                {
                    folderIds = new List<long>();
                }

                var itemUpdated = GetItemUpdatedUnix(item);
                var actorNames = new List<string>();
                var roleFlagsByName = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                if (!string.Equals(item.GetType().Name, "Series", StringComparison.Ordinal))
                try
                {
                    var people = libraryManager.GetItemPeople(item);
                    if (people != null && people.Count > 0)
                    {
                        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                        foreach (var person in people)
                        {
                            if (person == null)
                            {
                                continue;
                            }

                            var name = (person.Name ?? string.Empty).Trim();
                            if (name.Length == 0)
                            {
                                continue;
                            }

                            var isActor = person.Type == PersonType.Actor || person.Type == PersonType.GuestStar;
                            if (isActor && seen.Add(name))
                            {
                                actorNames.Add(name);
                            }

                            var typeName = person.Type.ToString();
                            int flag;
                            if (isActor || typeName == "SupportingActor")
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

                            roleFlagsByName.TryGetValue(name, out var prevFlags);
                            roleFlagsByName[name] = prevFlags | flag;
                        }
                    }
                }
                catch
                {
                }

                var genreNames = new List<string>();
                if (item.Genres != null)
                {
                    foreach (var raw in item.Genres)
                    {
                        var name = (raw ?? string.Empty).Trim();
                        if (name.Length > 0)
                        {
                            genreNames.Add(name);
                        }
                    }
                }

                var tagNames = new List<string>();
                if (item.Tags != null)
                {
                    foreach (var raw in item.Tags)
                    {
                        var name = (raw ?? string.Empty).Trim();
                        if (name.Length > 0)
                        {
                            tagNames.Add(name);
                        }
                    }
                }

                var playsByUser = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                if (userDataManager != null)
                {
                    foreach (var user in users)
                    {
                        if (user == null)
                        {
                            continue;
                        }

                        try
                        {
                            var userData = userDataManager.GetUserData(user, item);
                            if (userData != null && userData.PlayCount > 0)
                            {
                                playsByUser[user.Id.ToString("N")] = Convert.ToInt32(userData.PlayCount);
                            }
                        }
                        catch
                        {
                        }
                    }
                }

                foreach (var folderId in folderIds)
                {
                    if (!folderAccs.TryGetValue(folderId, out var acc))
                    {
                        acc = new KeyAccumulator();
                        folderAccs[folderId] = acc;
                    }

                    AddItem(acc, actorNames, genreNames, tagNames, playsByUser, null, itemUpdated, roleFlagsByName);
                }

                foreach (var user in users)
                {
                    if (user == null)
                    {
                        continue;
                    }

                    var uid = user.Id.ToString("N");
                    if (!visibleFolderIdsByUser.TryGetValue(uid, out var allowedIds))
                    {
                        allowedIds = new HashSet<long>();
                    }

                    var visible = allowedIds.Count > 0 && folderIds.Any(id => allowedIds.Contains(id));
                    if (!visible || !allAccByUser.TryGetValue(uid, out var allAcc))
                    {
                        continue;
                    }

                    AddItem(allAcc, actorNames, genreNames, tagNames, playsByUser, uid, itemUpdated, roleFlagsByName);
                }
            }
            catch
            {
            }
        }

        var snapshot = new LibraryCacheSnapshot { UpdatedAtUtc = DateTime.UtcNow };
        foreach (var user in users)
        {
            if (user == null)
            {
                continue;
            }

            var uid = user.Id.ToString("N");
            var folders = visibleFoldersByUser.TryGetValue(uid, out var list) ? list : new List<BaseItem>();
            foreach (var folder in folders)
            {
                var folderId = folder.InternalId;
                if (!folderAccs.TryGetValue(folderId, out var acc))
                {
                    acc = new KeyAccumulator();
                }

                var key = CacheKey(uid, folderId.ToString(CultureInfo.InvariantCulture));
                snapshot.Actors[key] = BuildActors(acc, uid, personByName);
                snapshot.RoleActors[key] = BuildRoleActors(acc, uid, personByName);
                snapshot.Genres[key] = BuildGenres(acc.GenreCounts, genreIds);
                snapshot.Tags[key] = BuildGenres(acc.TagCounts, tagIds);
            }

            if (folders.Count > 0 && allAccByUser.TryGetValue(uid, out var allAcc))
            {
                var allKey = CacheKey(uid, string.Empty);
                snapshot.Actors[allKey] = BuildActors(allAcc, uid, personByName);
                snapshot.RoleActors[allKey] = BuildRoleActors(allAcc, uid, personByName);
                snapshot.Genres[allKey] = BuildGenres(allAcc.GenreCounts, genreIds);
                snapshot.Tags[allKey] = BuildGenres(allAcc.TagCounts, tagIds);
            }
        }

        lock (Gate)
        {
            _snapshot = snapshot;
            _loaded = true;
            SaveLocked();
        }

        WriteLog("媒体库缓存已更新 | users=" + users.Length + " items=" + allItems.Count +
                 " actorKeys=" + snapshot.Actors.Count + " ms=" +
                 (int)(DateTime.UtcNow - started).TotalMilliseconds);
    }

    private static List<ActorEntry> BuildRoleActors(KeyAccumulator acc, string userId,
        Dictionary<string, BaseItem> personByName)
    {
        var list = new List<ActorEntry>();
        acc.RolePlaysByUser.TryGetValue(userId, out var playsMap);
        foreach (var pair in acc.RoleFlags)
        {
            if (!personByName.TryGetValue(pair.Key, out var personItem))
            {
                continue;
            }

            var id = personItem.InternalId;
            if (id <= 0)
            {
                continue;
            }

            var hasImage = false;
            var imageTag = string.Empty;
            try
            {
                hasImage = personItem.HasImage(ImageType.Primary, 0);
                var imageInfo = personItem.GetImageInfo(ImageType.Primary, 0);
                if (imageInfo != null)
                {
                    imageTag = imageInfo.DateModified.ToUnixTimeSeconds()
                        .ToString(CultureInfo.InvariantCulture);
                }
            }
            catch
            {
            }

            var plays = 0;
            if (playsMap != null)
            {
                playsMap.TryGetValue(pair.Key, out plays);
            }

            acc.RoleActorCount.TryGetValue(pair.Key, out var actorCount);
            acc.RoleDirectorCount.TryGetValue(pair.Key, out var directorCount);
            acc.RoleStaffCount.TryGetValue(pair.Key, out var staffCount);
            acc.RoleAllCount.TryGetValue(pair.Key, out var allCount);
            acc.RoleUpdated.TryGetValue(pair.Key, out var updated);
            list.Add(new ActorEntry
            {
                Id = id,
                Name = pair.Key,
                Count = actorCount,
                Plays = plays,
                HasImage = hasImage,
                ImageTag = imageTag,
                Updated = updated,
                RoleFlags = pair.Value,
                DirectorCount = directorCount,
                StaffCount = staffCount,
                AllCount = allCount
            });
        }

        return list;
    }

    private static Dictionary<string, long> BuildIdMap(ILibraryManager libraryManager, string itemType)
    {
        var map = new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
        try
        {
            var items = libraryManager.GetItemList(new InternalItemsQuery
            {
                IncludeItemTypes = new[] { itemType },
                Recursive = true
            }) ?? Array.Empty<BaseItem>();
            foreach (var item in items)
            {
                var name = (item.Name ?? string.Empty).Trim();
                if (name.Length > 0 && !map.ContainsKey(name))
                {
                    map[name] = item.InternalId;
                }
            }
        }
        catch (Exception exception)
        {
            WriteLog("媒体库缓存 | 读取 " + itemType + " 失败: " + exception.Message);
        }

        return map;
    }

    private static void AddItem(KeyAccumulator acc, List<string> actorNames, List<string> genreNames,
        List<string> tagNames, Dictionary<string, int> playsByUser, string playsOnlyUser, long itemUpdated,
        Dictionary<string, int> roleFlagsByName = null)
    {
        foreach (var name in actorNames)
        {
            acc.ActorCounts.TryGetValue(name, out var count);
            acc.ActorCounts[name] = count + 1;
            acc.ActorUpdated.TryGetValue(name, out var updated);
            if (itemUpdated > updated)
            {
                acc.ActorUpdated[name] = itemUpdated;
            }
            if (!string.IsNullOrEmpty(playsOnlyUser))
            {
                if (playsByUser.TryGetValue(playsOnlyUser, out var plays))
                {
                    acc.AddPlays(playsOnlyUser, name, plays);
                }
            }
            else
            {
                foreach (var pair in playsByUser)
                {
                    acc.AddPlays(pair.Key, name, pair.Value);
                }
            }
        }

        if (roleFlagsByName != null)
        {
            foreach (var pair in roleFlagsByName)
            {
                var name = pair.Key;
                var flags = pair.Value;
                acc.RoleFlags.TryGetValue(name, out var prevFlags);
                acc.RoleFlags[name] = prevFlags | flags;
                if ((flags & 2) != 0)
                {
                    acc.RoleActorCount.TryGetValue(name, out var ac);
                    acc.RoleActorCount[name] = ac + 1;
                }
                if ((flags & 4) != 0)
                {
                    acc.RoleDirectorCount.TryGetValue(name, out var dc);
                    acc.RoleDirectorCount[name] = dc + 1;
                }
                if ((flags & 8) != 0)
                {
                    acc.RoleStaffCount.TryGetValue(name, out var sc);
                    acc.RoleStaffCount[name] = sc + 1;
                }
                acc.RoleAllCount.TryGetValue(name, out var allc);
                acc.RoleAllCount[name] = allc + 1;
                acc.RoleUpdated.TryGetValue(name, out var updated);
                if (itemUpdated > updated)
                {
                    acc.RoleUpdated[name] = itemUpdated;
                }
                if (!string.IsNullOrEmpty(playsOnlyUser))
                {
                    if (playsByUser.TryGetValue(playsOnlyUser, out var plays))
                    {
                        acc.AddRolePlays(playsOnlyUser, name, plays);
                    }
                }
                else
                {
                    foreach (var playPair in playsByUser)
                    {
                        acc.AddRolePlays(playPair.Key, name, playPair.Value);
                    }
                }
            }
        }

        foreach (var genre in genreNames)
        {
            acc.GenreCounts.TryGetValue(genre, out var count);
            acc.GenreCounts[genre] = count + 1;
        }

        foreach (var tag in tagNames)
        {
            acc.TagCounts.TryGetValue(tag, out var count);
            acc.TagCounts[tag] = count + 1;
        }
    }

    private static long GetItemUpdatedUnix(BaseItem item)
    {
        try
        {
            if (item == null)
            {
                return 0;
            }
            var modified = item.DateModified.UtcDateTime;
            var created = item.DateCreated.UtcDateTime;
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

    private static List<ActorEntry> BuildActors(KeyAccumulator acc, string userId,
        Dictionary<string, BaseItem> personByName)
    {
        var list = new List<ActorEntry>();
        acc.PlaysByUser.TryGetValue(userId, out var playsMap);
        foreach (var pair in acc.ActorCounts)
        {
            if (!personByName.TryGetValue(pair.Key, out var personItem))
            {
                continue;
            }

            var id = personItem.InternalId;
            if (id <= 0)
            {
                continue;
            }

            var hasImage = false;
            var imageTag = string.Empty;
            try
            {
                hasImage = personItem.HasImage(ImageType.Primary, 0);
                var imageInfo = personItem.GetImageInfo(ImageType.Primary, 0);
                if (imageInfo != null)
                {
                    imageTag = imageInfo.DateModified.ToUnixTimeSeconds()
                        .ToString(CultureInfo.InvariantCulture);
                }
            }
            catch
            {
            }

            var plays = 0;
            if (playsMap != null)
            {
                playsMap.TryGetValue(pair.Key, out plays);
            }

            acc.ActorUpdated.TryGetValue(pair.Key, out var updated);
            list.Add(new ActorEntry
            {
                Id = id,
                Name = pair.Key,
                Count = pair.Value,
                Plays = plays,
                HasImage = hasImage,
                ImageTag = imageTag,
                Updated = updated
            });
        }

        return list;
    }

    private static List<GenreEntry> BuildGenres(Dictionary<string, int> counts,
        Dictionary<string, long> idMap)
    {
        var list = new List<GenreEntry>(counts.Count);
        foreach (var pair in counts)
        {
            idMap.TryGetValue(pair.Key, out var id);
            list.Add(new GenreEntry
            {
                Id = id,
                Name = pair.Key,
                Count = pair.Value
            });
        }

        return list
            .OrderByDescending(entry => entry.Count)
            .ThenBy(entry => entry.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    private static void WriteLog(string message)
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
#endif
