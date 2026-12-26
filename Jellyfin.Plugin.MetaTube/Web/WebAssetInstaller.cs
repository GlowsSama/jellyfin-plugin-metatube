#if __EMBY__
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using MediaBrowser.Common.Configuration;

namespace Jellyfin.Plugin.MetaTube.Web;

public static class WebAssetInstaller
{
    public static void Install(IApplicationPaths paths, Action<string> log)
    {
        try
        {
            var systemPath = paths?.ProgramSystemPath;
            if (string.IsNullOrWhiteSpace(systemPath))
            {
                return;
            }

            var webDir = Path.Combine(systemPath, "dashboard-ui");
            if (!Directory.Exists(webDir))
            {
                return;
            }

            var assembly = typeof(WebAssetInstaller).Assembly;
            var version = assembly.GetName().Version?.ToString() ?? "0";
            var assets = new Dictionary<string, string>
            {
                { "Web.jquery.js", "metatube-jquery.js" },
                { "Web.library-tabs.js", "metatube-library-tabs.js" },
                { "Web.enhance.js", "metatube-enhance.js" },
                { "Web.home-beautify.css", "metatube-home-beautify.css" },
                { "Web.home-beautify.js", "metatube-home-beautify.js" },
                { "Web.detail-beautify.css", "metatube-detail-beautify.css" },
                { "Web.detail-genres.js", "metatube-detail-genres.js" },
                { "Web.external-player.js", "metatube-external-player.js" },
                { "Web.danmaku.js", "metatube-danmaku.js" }
            };
            var resourceNames = assembly.GetManifestResourceNames();
            foreach (var asset in assets)
            {
                var resourceName = resourceNames.FirstOrDefault(name =>
                    name.EndsWith(asset.Key, StringComparison.OrdinalIgnoreCase));
                if (string.IsNullOrEmpty(resourceName))
                {
                    continue;
                }

                string content;
                using (var stream = assembly.GetManifestResourceStream(resourceName))
                {
                    if (stream == null)
                    {
                        continue;
                    }
                    using (var reader = new StreamReader(stream, Encoding.UTF8))
                    {
                        content = reader.ReadToEnd();
                    }
                }

                var targetPath = Path.Combine(webDir, asset.Value);
                if (!File.Exists(targetPath) || !string.Equals(File.ReadAllText(targetPath), content, StringComparison.Ordinal))
                {
                    File.WriteAllText(targetPath, content, new UTF8Encoding(false));
                }
            }

            var indexPath = Path.Combine(webDir, "index.html");
            if (!File.Exists(indexPath))
            {
                return;
            }

            var html = File.ReadAllText(indexPath);
            // Remove legacy manually-installed copies now managed by the plugin enhance settings.
            html = Regex.Replace(html, "<link[^>]*emby-crx/[^>]*>\\s*", string.Empty, RegexOptions.IgnoreCase);
            html = Regex.Replace(html, "<script[^>]*emby-crx/[^>]*>\\s*</script>\\s*", string.Empty, RegexOptions.IgnoreCase);
            html = Regex.Replace(html, "<script[^>]*danmaku\\.min\\.js[^>]*>\\s*</script>\\s*", string.Empty, RegexOptions.IgnoreCase);

            var bootstrapFiles = new[] { "metatube-jquery.js", "metatube-library-tabs.js", "metatube-enhance.js" };
            using (var sha = SHA256.Create())
            {
                var combined = new List<byte>();
                foreach (var name in assets.Values.Distinct().OrderBy(n => n, StringComparer.Ordinal))
                {
                    var filePath = Path.Combine(webDir, name);
                    if (File.Exists(filePath))
                    {
                        combined.AddRange(File.ReadAllBytes(filePath));
                    }
                }
                var hash = sha.ComputeHash(combined.ToArray());
                version = version + "-" + BitConverter.ToString(hash, 0, 6).Replace("-", "").ToLowerInvariant();
            }

            var updated = EnsureScriptTags(html, bootstrapFiles, version);

            if (!string.Equals(updated, html, StringComparison.Ordinal))
            {
                File.WriteAllText(indexPath, updated, new UTF8Encoding(false));
            }

            log?.Invoke("MetaTube web assets installed: " + webDir);        }
        catch (Exception exception)
        {
            log?.Invoke("Install library tabs web asset failed: " + exception.Message);
        }
    }
    private static string EnsureScriptTags(string html, string[] fileNames, string version)
    {
        foreach (var fileName in fileNames)
        {
            var pattern = new Regex("<script[^>]*" + Regex.Escape(fileName) + "[^>]*>\\s*</script>\\s*", RegexOptions.IgnoreCase);
            html = pattern.Replace(html, string.Empty);
        }
        var tags = new StringBuilder();
        foreach (var fileName in fileNames)
        {
            tags.Append("<script src=\"").Append(fileName).Append("?v=").Append(version).Append("\"></script>\n");
        }
        var idx = html.LastIndexOf("</body>", StringComparison.OrdinalIgnoreCase);
        return idx >= 0 ? html.Insert(idx, tags.ToString()) : html + "\n" + tags;
    }

}
#endif
