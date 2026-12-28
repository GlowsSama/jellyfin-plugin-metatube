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
    public const string DefaultMappingUrl =
        "https://github.com/jzdxjk/Jav-Actors-Mapping/raw/refs/heads/main/actor-mapping.xml";

    private const string MappingFileName = "metatube-actor-mapping.xml";
    private const string UrlSidecarName = "metatube-actor-mapping.url";

    private static readonly object Gate = new();
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromSeconds(60) };
    private static Dictionary<string, ActorMappingEntry> _byName = new(StringComparer.OrdinalIgnoreCase);
    private static DateTime _loadedFileWriteTime = DateTime.MinValue;
    private static string _filePath = string.Empty;
    private static Action<string> _log;
    private static int _refreshing;
    private static string _configuredUrl = DefaultMappingUrl;
    private static string _loadedUrl = string.Empty;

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

    private static string UrlSidecarPath
    {
        get
        {
            if (string.IsNullOrWhiteSpace(_filePath))
            {
                return string.Empty;
            }

            var dir = Path.GetDirectoryName(_filePath) ?? string.Empty;
            return Path.Combine(dir, UrlSidecarName);
        }
    }

    private static string NormalizeUrl(string url)
    {
        return string.IsNullOrWhiteSpace(url) ? DefaultMappingUrl : url.Trim();
    }

    private static bool IsSafeMappingUrl(string url)
    {
        if (string.IsNullOrWhiteSpace(url))
        {
            return false;
        }
        if (!Uri.TryCreate(url.Trim(), UriKind.Absolute, out var uri) ||
            !string.Equals(uri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase) ||
            string.IsNullOrWhiteSpace(uri.Host) ||
            !string.IsNullOrEmpty(uri.UserInfo) ||
            !string.IsNullOrEmpty(uri.Query) ||
            !string.IsNullOrEmpty(uri.Fragment))
        {
            return false;
        }
        var host = uri.Host.Trim('[', ']');
        if (string.Equals(host, "localhost", StringComparison.OrdinalIgnoreCase) ||
            host.EndsWith(".localhost", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }
        if (System.Net.IPAddress.TryParse(host, out var address))
        {
            if (System.Net.IPAddress.IsLoopback(address) ||
                address.Equals(System.Net.IPAddress.Any) ||
                address.Equals(System.Net.IPAddress.IPv6Any) ||
                address.IsIPv6LinkLocal ||
                address.IsIPv6SiteLocal)
            {
                return false;
            }
            var bytes = address.GetAddressBytes();
            if (bytes.Length == 4 &&
                (bytes[0] == 10 ||
                 (bytes[0] == 172 && bytes[1] >= 16 && bytes[1] <= 31) ||
                 (bytes[0] == 192 && bytes[1] == 168) ||
                 (bytes[0] == 169 && bytes[1] == 254) ||
                 (bytes[0] == 100 && bytes[1] >= 64 && bytes[1] <= 127)))
            {
                return false;
            }
            if (bytes.Length == 16 && (bytes[0] & 0xFE) == 0xFC)
            {
                return false;
            }
            return true;
        }
        return host.IndexOf('.') > 0;
    }

    public static void RefreshInBackground(string url, bool force)
    {
        if (string.IsNullOrWhiteSpace(_filePath))
        {
            return;
        }

        url = NormalizeUrl(url);
        if (!IsSafeMappingUrl(url))
        {
            WriteLog("忽略不安全的演员映射源地址");
            return;
        }
        _configuredUrl = url;

        if (!force && File.Exists(_filePath))
        {
            var sidecar = ReadSidecarUrl();
            var freshFile = DateTime.UtcNow - File.GetLastWriteTimeUtc(_filePath) < TimeSpan.FromHours(24);
            var sameUrl = !string.IsNullOrEmpty(sidecar) && string.Equals(sidecar, url, StringComparison.OrdinalIgnoreCase);
            if (freshFile && sameUrl)
            {
                return;
            }
        }

        if (Interlocked.Exchange(ref _refreshing, 1) == 1)
        {
            return;
        }

        var targetUrl = url;
        Task.Run(async () =>
        {
            try
            {
                await DownloadAndReloadAsync(targetUrl).ConfigureAwait(false);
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

    public static void SetConfiguredUrl(string url)
    {
        _configuredUrl = NormalizeUrl(url);
    }

    public static void OnConfigurationUpdated(string url)
    {
        url = NormalizeUrl(url);
        if (string.Equals(url, _configuredUrl, StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        _configuredUrl = url;
        RefreshInBackground(url, true);
    }

    public static void EnsureLoaded()
    {
        try
        {
            var url = _configuredUrl;
            var sidecar = ReadSidecarUrl();
            if (!string.IsNullOrWhiteSpace(sidecar) && !string.Equals(sidecar, url, StringComparison.OrdinalIgnoreCase))
            {
                // 配置里的地址已经变了，尝试用新地址加载。
                DownloadAndReload(url).GetAwaiter().GetResult();
                return;
            }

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
                DownloadAndReload(url).GetAwaiter().GetResult();
            }
        }
        catch (Exception exception)
        {
            WriteLog("加载演员映射表失败: " + exception.Message);
        }
    }

    public static (bool Ok, int Count, string Url, string Message) RefreshSync(string url)
    {
        url = NormalizeUrl(url);
        if (!IsSafeMappingUrl(url))
        {
            return (false, Count, url, "映射源地址无效（仅支持公网 https 地址）");
        }
        _configuredUrl = url;
        try
        {
            DownloadAndReload(url).GetAwaiter().GetResult();
            return (true, Count, url, "已更新");
        }
        catch (Exception exception)
        {
            WriteLog("更新演员映射表失败: " + exception.Message);
            return (false, Count, url, exception.Message);
        }
    }

    private static async Task DownloadAndReloadAsync(string url)
    {
        await DownloadAndReload(url).ConfigureAwait(false);
    }

    private static async Task DownloadAndReload(string url)
    {
        if (string.IsNullOrWhiteSpace(_filePath))
        {
            return;
        }
        if (!IsSafeMappingUrl(url))
        {
            throw new InvalidOperationException("映射源地址无效（仅支持公网 https 地址）");
        }

        using var request = new HttpRequestMessage(HttpMethod.Get, url);
        request.Headers.TryAddWithoutValidation("User-Agent", "MetaTube-Plugin");
        using var response = await Http.SendAsync(request).ConfigureAwait(false);
        response.EnsureSuccessStatusCode();
        var tempPath = _filePath + "." + Guid.NewGuid().ToString("N") + ".tmp";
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

        try
        {
            var sidecar = UrlSidecarPath;
            if (!string.IsNullOrEmpty(sidecar))
            {
                File.WriteAllText(sidecar, url);
            }
        }
        catch
        {
        }

        _loadedUrl = url;
        LoadFile(_filePath);
        WriteLog("演员映射表已更新 | 条目=" + Count + " | 地址=" + url);
    }

    private static string ReadSidecarUrl()
    {
        try
        {
            var sidecar = UrlSidecarPath;
            if (!string.IsNullOrEmpty(sidecar) && File.Exists(sidecar))
            {
                return File.ReadAllText(sidecar).Trim();
            }
        }
        catch
        {
        }

        return string.Empty;
    }

    private static void LoadFile(string path)
    {
        var map = new Dictionary<string, ActorMappingEntry>(StringComparer.OrdinalIgnoreCase);
        var doc = XDocument.Load(path);
        var actorElement = doc.Root?.Element("actor");
        if (actorElement == null)
        {
            lock (Gate)
            {
                _byName = map;
                _loadedFileWriteTime = File.GetLastWriteTimeUtc(path);
            }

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
