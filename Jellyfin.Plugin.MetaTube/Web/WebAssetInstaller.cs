#if __EMBY__
using System.Reflection;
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
                { "Web.library-tabs.js", "metatube-library-tabs.js" },
                { "Web.enhance.js", "metatube-enhance.js" },
                { "Web.home-beautify.css", "metatube-home-beautify.css" },
                { "Web.home-beautify.js", "metatube-home-beautify.js" },
                { "Web.detail-beautify.css", "metatube-detail-beautify.css" },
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

            var updated = UpsertScriptTag(html, "metatube-library-tabs.js", version);
            updated = UpsertScriptTag(updated, "metatube-enhance.js", version);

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
    private static string UpsertScriptTag(string html, string fileName, string version)
    {
        var tag = "<script src=\"" + fileName + "?v=" + version + "\"></script>";
        var pattern = new Regex("<script[^>]*" + Regex.Escape(fileName) + "[^>]*>\\s*</script>", RegexOptions.IgnoreCase);
        if (pattern.IsMatch(html))
        {
            return pattern.Replace(html, tag);
        }
        var idx = html.LastIndexOf("</body>", StringComparison.OrdinalIgnoreCase);
        return idx >= 0 ? html.Insert(idx, tag + "\n") : html + "\n" + tag;
    }

}
#endif
