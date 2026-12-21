using Jellyfin.Plugin.MetaTube.Configuration;
using MediaBrowser.Common.Plugins;
#if __EMBY__
using MediaBrowser.Common;
using MediaBrowser.Common.Configuration;
using MediaBrowser.Controller.Plugins;
using MediaBrowser.Model.Drawing;
using MediaBrowser.Model.Plugins;
#else
using MediaBrowser.Model.Plugins;
using MediaBrowser.Model.Serialization;
using MediaBrowser.Common.Configuration;
#endif

namespace Jellyfin.Plugin.MetaTube;

#if __EMBY__
public class Plugin : BasePluginSimpleUI<PluginConfiguration>, IHasThumbImage, IHasWebPages
{
    public Plugin(IApplicationHost applicationHost) : base(applicationHost)
    {
        Instance = this;
        JavDbMetadataStatePath = Path.Combine(
            applicationHost.Resolve<IApplicationPaths>().PluginConfigurationsPath,
            ScheduledTasks.JavDbMetadataStateStore.StateFileName);
    }
#else
public class Plugin : BasePlugin<PluginConfiguration>, IHasWebPages
{
    public Plugin(IApplicationPaths applicationPaths, IXmlSerializer xmlSerializer) : base(applicationPaths,
        xmlSerializer)
    {
        Instance = this;
        JavDbMetadataStatePath = Path.Combine(
            applicationPaths.PluginConfigurationsPath,
            ScheduledTasks.JavDbMetadataStateStore.StateFileName);
    }
#endif

    public const string ProviderName = "MetaTube";

    public const string ProviderId = "MetaTube";

    public override string Name => ProviderName;

    public override string Description =>
#if __EMBY__
        "适用于 Emby 的 MetaTube 插件";
#else
        "MetaTube Plugin for Jellyfin";
#endif

    public override Guid Id => Guid.Parse("01cc53ec-c415-4108-bbd4-a684a9801a32");

    public static Plugin Instance { get; private set; }

    public string JavDbMetadataStatePath { get; }

    public IEnumerable<PluginPageInfo> GetPages()
    {
        return new[]
        {
            new PluginPageInfo
            {
                Name = Name,
                EmbeddedResourcePath = $"{GetType().Namespace}.Configuration.configPage.html"
            }
        };
    }

#if !__EMBY__
    public void SaveConfiguration(PluginConfiguration configuration)
    {
        UpdateConfiguration(configuration);
    }
#endif

#if __EMBY__
    public PluginConfiguration Configuration => GetOptions();

    public void SaveConfiguration(PluginConfiguration configuration)
    {
        SaveOptions(configuration);
    }

    public Stream GetThumbImage()
    {
        return GetType().Assembly.GetManifestResourceStream($"{GetType().Namespace}.thumb.png");
    }

    public ImageFormat ThumbImageFormat => ImageFormat.Png;
#endif
}
