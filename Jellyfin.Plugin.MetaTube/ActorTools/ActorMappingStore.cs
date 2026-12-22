using System.Xml.Linq;

namespace Jellyfin.Plugin.MetaTube.ActorTools;

public sealed class ActorMappingEntry
{
    public string ZhCn { get; set; } = string.Empty;
    public string ZhTw { get; set; } = string.Empty;
    public string Jp { get; set; } = string.Empty;
    public string Bio { get; set; } = string.Empty;
    public string TmdbId { get; set; } = string.Empty;
    public string PageId { get; set; } = string.Empty;
    public List<string> Names { get; set; } = new();

    public string Canonical => !string.IsNullOrWhiteSpace(ZhCn) ? ZhCn : Names.FirstOrDefault() ?? string.Empty;
}

public static class ActorMappingStore
{
    private const string MappingUrl =
        "https://raw.githubusercontent.com/li-peifeng/Jav-Actors-Mapping/main/actor-mapping.xml";
    private const string MappingFileName = "metatube-actor-mapping.xml";

    private static readonly object Gate = new();
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromSeconds(60) };
    private static Dictionary<string, ActorMappingEntry> _byName = new(StringComparer.OrdinalIgnoreCase);
    private static DateTime _loadedFileWriteTime = DateTime.MinValue;
    private static string _filePath = string.Empty;
    private static Action<string> _log;
    private static int _refreshing;

    public static bool IsLoaded
    {
        get
        {
            lock (Gate)
            {
                return _byName.Count > 0;
            }
        }
    }

    public static int Count
    {
        get
        {
            lock (Gate)
            {
                return _byName.Count;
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
                : Path.Combine(pluginConfigurationsPath, MappingFileName);
        }
        catch
        {
            _filePath = string.Empty;
        }
    }

    public static void RefreshInBackground(bool force)
    {
        if (string.IsNullOrWhiteSpace(_filePath))
        {
            return;
        }

        if (!force && File.Exists(_filePath) && DateTime.UtcNow - File.GetLastWriteTimeUtc(_filePath) < TimeSpan.FromHours(24))
        {
            return;
        }

        if (Interlocked.Exchange(ref _refreshing, 1) == 1)
        {
            return;
        }

        Task.Run(async () =>
        {
            try
            {
                await DownloadAndReloadAsync().ConfigureAwait(false);
            }
            catch (Exception exception)
            {
                WriteLog("更新演员映射表失败: " + exception.Message);
            }
            finally
            {
                Interlocked.Exchange(ref _refreshing, 0);
            }
        });
    }

    public static void EnsureLoaded()
    {
        try
        {
            if (!string.IsNullOrWhiteSpace(_filePath) && File.Exists(_filePath))
            {
                var writeTime = File.GetLastWriteTimeUtc(_filePath);
                if (_byName.Count == 0 || writeTime != _loadedFileWriteTime)
                {
                    LoadFile(_filePath);
                }

                if (_byName.Count > 0)
                {
                    return;
                }
            }

            if (!string.IsNullOrWhiteSpace(_filePath))
            {
                DownloadAndReloadAsync().GetAwaiter().GetResult();
            }
        }
        catch (Exception exception)
        {
            WriteLog("加载演员映射表失败: " + exception.Message);
        }
    }

    private static async Task DownloadAndReloadAsync()
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, MappingUrl);
        request.Headers.TryAddWithoutValidation("User-Agent", "MetaTube-Plugin");
        using var response = await Http.SendAsync(request).ConfigureAwait(false);
        response.EnsureSuccessStatusCode();
        var tempPath = _filePath + ".tmp";
        using (var stream = await response.Content.ReadAsStreamAsync().ConfigureAwait(false))
        using (var file = File.Create(tempPath))
        {
            await stream.CopyToAsync(file).ConfigureAwait(false);
        }

        try
        {
            if (File.Exists(_filePath))
            {
                File.Replace(tempPath, _filePath, null);
            }
            else
            {
                File.Move(tempPath, _filePath);
            }
        }
        catch
        {
            File.Copy(tempPath, _filePath, true);
            try { File.Delete(tempPath); } catch { }
        }

        LoadFile(_filePath);
        WriteLog("演员映射表已更新 | 条目=" + Count);
    }

    private static void LoadFile(string path)
    {
        var map = new Dictionary<string, ActorMappingEntry>(StringComparer.OrdinalIgnoreCase);
        var doc = XDocument.Load(path);
        var actorElement = doc.Root?.Element("actor");
        if (actorElement == null)
        {
            return;
        }

        foreach (var element in actorElement.Elements("a"))
        {
            try
            {
                var zhCn = Clean((string)element.Attribute("zh_cn"));
                var zhTw = Clean((string)element.Attribute("zh_tw"));
                var jp = Clean((string)element.Attribute("jp"));
                var keyword = Clean((string)element.Attribute("keyword"));
                var names = new List<string>();
                void AddName(string value)
                {
                    if (value.Length == 0)
                    {
                        return;
                    }

                    if (!names.Any(existing => string.Equals(existing, value, StringComparison.OrdinalIgnoreCase)))
                    {
                        names.Add(value);
                    }
                }

                AddName(zhCn);
                AddName(zhTw);
                AddName(jp);
                foreach (var keywordName in keyword.Split(new[] { ',', '，' }, StringSplitOptions.RemoveEmptyEntries))
                {
                    AddName(keywordName.Trim());
                }

                if (names.Count == 0)
                {
                    continue;
                }

                var entry = new ActorMappingEntry
                {
                    ZhCn = zhCn,
                    ZhTw = zhTw,
                    Jp = jp,
                    Bio = Clean((string)element.Attribute("bio_graphy")),
                    TmdbId = Clean((string)element.Attribute("tmdb_id")),
                    PageId = Clean((string)element.Attribute("page_id")),
                    Names = names
                };

                foreach (var name in names)
                {
                    var key = Normalize(name);
                    if (key.Length > 0 && !map.ContainsKey(key))
                    {
                        map[key] = entry;
                    }
                }
            }
            catch
            {
            }
        }

        lock (Gate)
        {
            _byName = map;
            _loadedFileWriteTime = File.GetLastWriteTimeUtc(path);
        }
    }

    public static ActorMappingEntry Find(string name)
    {
        var key = Normalize(name);
        if (key.Length == 0)
        {
            return null;
        }

        EnsureLoaded();

        Dictionary<string, ActorMappingEntry> map;
        lock (Gate)
        {
            map = _byName;
        }

        if (map.Count == 0)
        {
            return null;
        }

        if (map.TryGetValue(key, out var entry))
        {
            return entry;
        }

        // 括号别名：如「河北彩花（河北彩伽）」拆成 base / inner 再查。
        var match = System.Text.RegularExpressions.Regex.Match(name,
            @"^(?<base>.*?)[（(【\[［](?<inner>.*?)[）)】\]］]\s*$");
        if (match.Success)
        {
            foreach (var part in new[] { match.Groups["base"].Value, match.Groups["inner"].Value })
            {
                var partKey = Normalize(part);
                if (partKey.Length > 0 && map.TryGetValue(partKey, out entry))
                {
                    return entry;
                }
            }
        }

        return null;
    }

    public static bool IsActress(string name)
    {
        return Find(name) != null;
    }

    private static string Clean(string value)
    {
        return string.IsNullOrWhiteSpace(value) ? string.Empty : value.Replace('\u00A0', ' ').Trim();
    }

    public static string Normalize(string value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return string.Empty;
        }

        return string.Join(" ", value.Replace('\u00A0', ' ').Split((char[])null,
            StringSplitOptions.RemoveEmptyEntries)).Trim().ToLowerInvariant();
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
