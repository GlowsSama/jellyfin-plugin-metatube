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
            var resourceName = assembly.GetManifestResourceNames()
                .FirstOrDefault(name => name.EndsWith("Web.library-tabs.js", StringComparison.OrdinalIgnoreCase));
            if (string.IsNullOrEmpty(resourceName))
            {
                return;
            }

            string script;
            using (var stream = assembly.GetManifestResourceStream(resourceName))
            {
                if (stream == null)
                {
                    return;
                }
                using (var reader = new StreamReader(stream, Encoding.UTF8))
                {
                    script = reader.ReadToEnd();
                }
            }

            var jsPath = Path.Combine(webDir, "metatube-library-tabs.js");
            if (!File.Exists(jsPath) || !string.Equals(File.ReadAllText(jsPath), script, StringComparison.Ordinal))
            {
                File.WriteAllText(jsPath, script, new UTF8Encoding(false));
            }

            var indexPath = Path.Combine(webDir, "index.html");
            if (!File.Exists(indexPath))
            {
                return;
            }

            var html = File.ReadAllText(indexPath);
            var version = assembly.GetName().Version?.ToString() ?? "0";
            var tag = "<script src=\"metatube-library-tabs.js?v=" + version + "\"></script>";
            var pattern = new Regex("<script[^>]*metatube-library-tabs\\.js[^>]*>\\s*</script>", RegexOptions.IgnoreCase);
            string updated;
            if (pattern.IsMatch(html))
            {
                updated = pattern.Replace(html, tag);
            }
            else
            {
                var idx = html.LastIndexOf("</body>", StringComparison.OrdinalIgnoreCase);
                updated = idx >= 0 ? html.Insert(idx, tag + "\n") : html + "\n" + tag;
            }

            if (!string.Equals(updated, html, StringComparison.Ordinal))
            {
                File.WriteAllText(indexPath, updated, new UTF8Encoding(false));
            }

            log?.Invoke("Library tabs web asset installed: " + jsPath);
        }
        catch (Exception exception)
        {
            log?.Invoke("Install library tabs web asset failed: " + exception.Message);
        }
    }
}
#endif
