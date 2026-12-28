using Jellyfin.Plugin.MetaTube.ActorTools;
using Jellyfin.Plugin.MetaTube.Configuration;
using Jellyfin.Plugin.MetaTube.Extensions;
using Jellyfin.Plugin.MetaTube.SmartCollections;
using MediaBrowser.Common.Plugins;
#if __EMBY__
using MediaBrowser.Common;
using MediaBrowser.Common.Configuration;
using MediaBrowser.Common.Plugins;
using MediaBrowser.Controller.Collections;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
using MediaBrowser.Controller.Net;
using MediaBrowser.Controller.Plugins;
using MediaBrowser.Model.Drawing;
using MediaBrowser.Model.Logging;
using MediaBrowser.Model.Plugins;
using MediaBrowser.Model.Serialization;
#else
using MediaBrowser.Common.Configuration;
using MediaBrowser.Controller.Collections;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
using MediaBrowser.Model.Plugins;
using MediaBrowser.Model.Serialization;
using Microsoft.Extensions.Logging;
#endif

namespace Jellyfin.Plugin.MetaTube;

#if __EMBY__
public class Plugin : BasePlugin<PluginConfiguration>, IHasThumbImage, IHasWebPages
{
    public Plugin(IApplicationPaths applicationPaths, IXmlSerializer xmlSerializer,
        ILibraryManager libraryManager, ICollectionManager collectionManager,
        IUserManager userManager, IUserDataManager userDataManager, ILogManager logManager,
        IAuthorizationContext authorizationContext)
        : base(applicationPaths, xmlSerializer)
    {
        Instance = this;
        MigrateLegacyJsonConfiguration(applicationPaths);

        var logger = logManager.CreateLogger<Plugin>();
        SmartCollectionEngine.Initialize(libraryManager, collectionManager, userManager, userDataManager,
            applicationPaths.DataPath, message => logger.Info(message));
        ActorRuntime.Initialize(libraryManager, userManager, userDataManager, message => logger.Info(message), authorizationContext);
        Web.WebAssetInstaller.Install(applicationPaths, message => logger.Info(message));
        ActorMappingStore.Initialize(applicationPaths.PluginConfigurationsPath, message => logger.Info(message));
        ActorMappingStore.RefreshInBackground(null, false);
        LibraryCacheService.Initialize(applicationPaths.PluginConfigurationsPath, message => logger.Info(message));
        LibraryCacheService.Start();
        ActorMergeService.Initialize(libraryManager, message => logger.Info(message));
        libraryManager.ItemAdded += OnLibraryItemAdded;
        libraryManager.ItemUpdated += OnLibraryItemUpdated;
        libraryManager.ItemRemoved += OnLibraryItemRemoved;
        userDataManager.UserDataSaved += OnUserDataSaved;
    }

    // 旧版本用 BasePluginSimpleUI 把配置存在 MetaTube.json；换成 BasePlugin<T> 后是 XML 文件，
    // 首次启动时把旧 JSON 迁移过来，避免升级后设置丢失。
    private void MigrateLegacyJsonConfiguration(IApplicationPaths applicationPaths)
    {
        try
        {
            var xmlPath = Path.Combine(applicationPaths.PluginConfigurationsPath, Name + ".xml");
            var jsonPath = Path.Combine(applicationPaths.PluginConfigurationsPath, Name + ".json");
            if (File.Exists(xmlPath) || !File.Exists(jsonPath))
            {
                return;
            }

            var json = File.ReadAllText(jsonPath);
            var options = new System.Text.Json.JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                Converters = { new System.Text.Json.Serialization.JsonStringEnumConverter() }
            };
            var configuration = System.Text.Json.JsonSerializer.Deserialize<PluginConfiguration>(json, options);
            if (configuration == null)
            {
                return;
            }

            // 此时插件还没被 Emby 加载器设置好 ConfigurationFileName，直接写 XML 文件，
            // 之后 Emby 读取 MetaTube.xml 就会拿到迁移后的配置。
            var serializer = new System.Xml.Serialization.XmlSerializer(typeof(PluginConfiguration));
            using (var writer = new StreamWriter(xmlPath))
            {
                serializer.Serialize(writer, configuration);
            }

            File.Move(jsonPath, jsonPath + ".bak", true);
        }
        catch (Exception exception)
        {
            try
            {
                File.WriteAllText(Path.Combine(Path.GetTempPath(), "metatube-migrate.log"), exception.ToString());
            }
            catch
            {
            }
        }
    }
#else
public class Plugin : BasePlugin<PluginConfiguration>, IHasWebPages
{
    public Plugin(IApplicationPaths applicationPaths, IXmlSerializer xmlSerializer,
        ILibraryManager libraryManager, ICollectionManager collectionManager,
        IUserManager userManager, IUserDataManager userDataManager, ILogger<Plugin> logger)
        : base(applicationPaths, xmlSerializer)
    {
        Instance = this;

        SmartCollectionEngine.Initialize(libraryManager, collectionManager, userManager, userDataManager,
            applicationPaths.DataPath, message => logger.LogInformation("{Message}", message));
        ActorRuntime.Initialize(libraryManager, userManager, userDataManager, message => logger.LogInformation("{Message}", message));
        ActorMappingStore.Initialize(applicationPaths.PluginConfigurationsPath, message => logger.LogInformation("{Message}", message));
        ActorMappingStore.RefreshInBackground(null, false);
        ActorMergeService.Initialize(libraryManager, message => logger.LogInformation("{Message}", message));
        libraryManager.ItemAdded += OnLibraryItemAdded;
        libraryManager.ItemUpdated += OnLibraryItemUpdated;
        libraryManager.ItemRemoved += OnLibraryItemRemoved;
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

    public override void UpdateConfiguration(BasePluginConfiguration configuration)
    {
        // base.UpdateConfiguration 之前 Configuration 仍是磁盘加载的旧配置，传给引擎用于补齐启动时的签名基线。
        var previousSmartJson = Configuration?.SmartCollections;
        base.UpdateConfiguration(configuration);
        SmartCollectionEngine.OnConfigurationUpdated(previousSmartJson);
        ActorMergeService.OnConfigurationUpdated();
        try
        {
            ActorMappingStore.OnConfigurationUpdated(Configuration?.ActorMappingUrl);
        }
        catch
        {
        }
#if __EMBY__
        try
        {
            LibraryCacheService.OnConfigurationUpdated();
        }
        catch
        {
        }
#endif
    }

    private static void OnLibraryItemAdded(object sender, ItemChangeEventArgs args)
    {
        HandleLibraryItemChanged(args, true);
    }

    private static void OnLibraryItemRemoved(object sender, ItemChangeEventArgs args)
    {
        HandleLibraryItemChanged(args, true);
    }

    private static void OnLibraryItemUpdated(object sender, ItemChangeEventArgs args)
    {
        HandleLibraryItemChanged(args, false);
    }

    private static void HandleLibraryItemChanged(ItemChangeEventArgs args, bool structural)
    {
        try
        {
            if (args?.Item is Video)
            {
                SmartCollectionEngine.OnLibraryChanged(structural);
            }
#if __EMBY__
            if (args?.Item is Video || args?.Item is Person)
            {
                LibraryCacheService.OnItemAdded();
            }
            if (args?.Item is Video videoItem)
            {
                ActorTools.ActorMergeService.SchedulePeopleEnforce(videoItem.InternalId);
            }
#endif
        }
        catch
        {
        }
    }

#if __EMBY__
    private static void OnUserDataSaved(object sender, UserDataSaveEventArgs args)
    {
        try
        {
            if (args?.Item is Video)
            {
                LibraryCacheService.OnItemAdded();
                SmartCollectionEngine.OnUserDataChanged();
            }
        }
        catch
        {
        }
    }
#endif

    public static Plugin Instance { get; private set; }

    public IEnumerable<PluginPageInfo> GetPages()
    {
        var pages = new List<PluginPageInfo>
        {
            new PluginPageInfo
            {
                Name = Name,
                EmbeddedResourcePath = $"{GetType().Namespace}.Configuration.configPage.html"
            }
        };
#if __EMBY__
        // Emby 注入页面 HTML 时不会执行内联 <script>，页面通过 data-controller="__plugin/MetaTubejs"
        // 加载这份 JS 模块（页面里的逻辑与 configPage.html 内联脚本同源）。
        pages.Add(new PluginPageInfo
        {
            Name = Name + "js",
            EmbeddedResourcePath = $"{GetType().Namespace}.Configuration.configPage.js"
        });
#endif
        return pages;
    }

#if !__EMBY__
    public void SaveConfiguration(PluginConfiguration configuration)
    {
        UpdateConfiguration(configuration);
    }
#endif

#if __EMBY__
    public void SaveConfiguration(PluginConfiguration configuration)
    {
        UpdateConfiguration(configuration);
    }

    public Stream GetThumbImage()
    {
        return GetType().Assembly.GetManifestResourceStream($"{GetType().Namespace}.thumb.png");
    }

    public ImageFormat ThumbImageFormat => ImageFormat.Png;
#endif
}
