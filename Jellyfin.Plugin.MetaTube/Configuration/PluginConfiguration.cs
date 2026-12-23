using System.Text;
using Jellyfin.Plugin.MetaTube.Helpers;
using Jellyfin.Plugin.MetaTube.ScheduledTasks;
using Jellyfin.Plugin.MetaTube.Translation;
#if __EMBY__
using System.ComponentModel;
using Emby.Web.GenericEdit;
using Emby.Web.GenericEdit.Common;
using MediaBrowser.Model.Attributes;
using MediaBrowser.Model.Plugins;

#else
using MediaBrowser.Model.Plugins;
#endif

namespace Jellyfin.Plugin.MetaTube.Configuration;

public class PluginConfiguration : BasePluginConfiguration
{

#if __EMBY__
    [DisplayName("服务器")]
    [Description("MetaTube 服务器的完整地址，建议使用 HTTPS。")]
    [Required]
#endif
    public string Server { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("访问令牌")]
    [Description("MetaTube 服务器的访问令牌；如果服务器未设置令牌，请留空。")]
#endif
    public string Token { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("FlareSolverr 地址")]
    [Description("FlareSolverr API 地址，例如 http://flaresolverr:8191/v1。留空表示禁用。")]
#endif
    public string FlareSolverrEndpoint { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("允许自动更新")]
    [Description("通过计划任务自动更新插件。")]
    public bool EnableAutoUpdate { get; set; } = true;
#endif

#if __EMBY__
    [DisplayName("自动创建合集")]
    [Description("按系列自动创建合集。")]
#endif
    public bool EnableCollections { get; set; } = false;

#if __EMBY__
    [DisplayName("刮削预告片")]
    [Description("生成 strm 格式的在线视频预告片。")]
    [Browsable(false)]
#endif
    public bool EnableTrailers { get; set; } = false;

#if __EMBY__
    [DisplayName("流派由 JAVDB 提供")]
    [Description("使用 JAVDB 的流派替换影片流派。与「流派由映射表提供」互斥。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbGenres
    {
        get => _replaceJavDbGenres;
        set
        {
            _replaceJavDbGenres = value;
            if (value)
                _useTaxonomyGenres = false;
        }
    }

#if __EMBY__
    [DisplayName("流派由映射表提供")]
    [Description("使用服务端流派映射表的规范中文标签作为影片流派，不再由 JAVDB 覆盖。与「流派由 JAVDB 提供」互斥。")]
    [Browsable(false)]
#endif
    public bool UseTaxonomyGenres
    {
        get => _useTaxonomyGenres;
        set
        {
            _useTaxonomyGenres = value;
            if (value)
                _replaceJavDbGenres = false;
        }
    }

    private bool _replaceJavDbGenres = false;
    private bool _useTaxonomyGenres = true;

#if __EMBY__
    [DisplayName("流派合并来源")]
    [Description("逗号分隔的额外来源（最多 5 个），它们的流派会与主来源的流派取并集去重；留空关闭。")]
#endif
    public string GenreMergeProviders { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("流派跟随默认元数据")]
    [Description("勾选时流派包含默认元数据的流派；未勾选时只使用额外来源的流派。")]
#endif
    public bool GenreFollowDefault { get; set; } = true;

#if __EMBY__
    [DisplayName("首页演员墙")]
    [Description("在 Emby 首页显示演员墙。")]
#endif
    public bool EnableActorWall { get; set; } = true;

#if __EMBY__
    [DisplayName("演员写真墙")]
    [Description("在 Emby 演员详情页显示写真墙。")]
#endif
    public bool EnableActorStills { get; set; } = true;

#if __EMBY__
    [DisplayName("首页美化")]
    [Description("启用 emby-crx 风格首页美化（横幅、媒体库封面等）。")]
#endif
    public bool EnableHomeBeautify { get; set; } = true;

#if __EMBY__
    [DisplayName("首页美化-媒体库悬浮显示库名")]
    [Description("首页媒体库封面鼠标悬浮时居中显示库名。")]
#endif
    public bool EnableHomeBeautifyLibraryTitle { get; set; } = true;

#if __EMBY__
    [DisplayName("详情页美化")]
    [Description("启用详情页圆角、背景模糊、信息标签等样式优化。")]
#endif
    public bool EnableDetailBeautify { get; set; } = true;

#if __EMBY__
    [DisplayName("外置播放器")]
    [Description("在影片详情页添加 PotPlayer/VLC/MPV 等外置播放器按钮。")]
#endif
    public bool EnableExternalPlayer { get; set; } = true;

#if __EMBY__
    [DisplayName("弹幕库")]
    [Description("在视频播放页加载弹弹 Play 弹幕（已适配 Emby 4.10）。")]
#endif
    public bool EnableDanmaku { get; set; } = true;

#if __EMBY__
    [DisplayName("顶部导航栏标签页")]
    [Description("在媒体库顶部导航栏显示演员 / 流派 / 标签标签页。")]
#endif
    public bool EnableLibraryNavTabs { get; set; } = true;

#if __EMBY__
    [DisplayName("演员浏览")]
    [Description("启用媒体库演员标签页。")]
#endif
    public bool EnableLibraryActorTab { get; set; } = true;

#if __EMBY__
    [DisplayName("流派与标签浏览")]
    [Description("启用媒体库流派 / 标签标签页及双风格显示。")]
#endif
    public bool EnableLibraryGenreTagTabs { get; set; } = true;

#if __EMBY__
    [DisplayName("外置播放器按钮")]
    [Description("启用的外置播放器按钮 ID 列表（逗号分隔）；留空表示全部启用。")]
    [Browsable(false)]
#endif
    public string ExternalPlayerButtons { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("用户增强设置")]
    [Description("按用户保存的增强设置（JSON），例如演员墙和写真墙开关。")]
    [Browsable(false)]
#endif
    public string UserEnhanceSettings { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("自定义 JavaScript 项目")]
    [Description("个性化管理：自定义 JavaScript 项目列表（JSON）。")]
    [Browsable(false)]
#endif
    public string CustomJsEntries { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("自定义 CSS 项目")]
    [Description("个性化管理：自定义 CSS 项目列表（JSON）。")]
    [Browsable(false)]
#endif
    public string CustomCssEntries { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("自定义 CSS")]
    [Description("个性化管理：在所有页面加载的自定义 CSS。")]
    [Browsable(false)]
#endif
    public string CustomCss { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("自定义 JavaScript")]
    [Description("个性化管理：在所有页面加载的自定义 JavaScript。")]
    [Browsable(false)]
#endif
    public string CustomJs { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("AVDB 服务地址")]
    [Description("用于演员写真墙的 AVDB 服务地址，例如 http://192.168.2.3:9444。留空则回退 MetaTube 图片。")]
#endif
    public string AvdbApiBaseUrl { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("AVDB API Key")]
    [Description("用于访问 AVDB 写真索引的 API Key。")]
#endif
    public string AvdbApiKey { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("缓存演员/流派/标签")]
    [Description("自动缓存媒体库的演员、流派、标签数据，打开媒体库标签页时直接读取本地缓存。")]
    [Browsable(false)]
#endif
    public bool EnableLibraryCache
    {
        get => true;
        set { }
    }

#if __EMBY__
    [DisplayName("智能收藏")]
    [Description("收藏页保存的智能收藏定义与同步状态（JSON）。")]
    [Browsable(false)]
#endif
    public string SmartCollections { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("演员映射表地址")]
    [Description("演员映射表 XML 地址（提供别名、女演员过滤等）。")]
    [Browsable(false)]
#endif
    public string ActorMappingUrl { get; set; } =
        "https://github.com/jzdxjk/Jav-Actors-Mapping/raw/refs/heads/main/actor-mapping.xml";

#if __EMBY__
    [DisplayName("演员别名映射")]
    [Description("演员显示名与别名映射（JSON），用于以后刮削结果自动按映射后的名字命名。")]
    [Browsable(false)]
#endif
    public string ActorAliasMappings { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("演员合并请求")]
    [Description("演员页提交的合并请求（JSON）。")]
    [Browsable(false)]
#endif
    public string ActorMergeRequest { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("演员合并结果")]
    [Description("演员合并结果（JSON）。")]
    [Browsable(false)]
#endif
    public string ActorMergeResult { get; set; } = string.Empty;

    public List<string> GetGenreMergeProviders()
    {
        return (GenreMergeProviders ?? string.Empty)
            .Split(new[] { ',', '，', ';', '；' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(item => item.Trim())
            .Where(item => item.Length > 0 && !IsJavDbProvider(item))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(5)
            .ToList();
    }

#if __EMBY__
    [DisplayName("标签(系列)")]
    [Description("使用 JAVDB 的系列替换影片标签。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbTags { get; set; } = false;

#if __EMBY__
    [DisplayName("工作室(厂牌,发行商)")]
    [Description("使用 JAVDB 的片商和发行商替换影片工作室。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbStudios { get; set; } = false;

#if __EMBY__
    [DisplayName("演员真实信息")]
    [Description("使用 JAVDB 的演员列表替换影片演员，同时保留导演等其他人员信息。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbActors { get; set; } = false;

#if __EMBY__
    [DisplayName("导演信息")]
    [Description("使用 JAVDB 的导演列表替换影片导演，同时保留演员等其他人员信息。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbDirectors { get; set; } = false;

#if __EMBY__
    [DisplayName("评分")]
    [Description("使用 JAVDB 的公众评分替换影片评分。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbRating { get; set; } = false;

#if __EMBY__
    [DisplayName("发行时间")]
    [Description("使用 JAVDB 的发行日期替换影片首映日期和发行年份。")]
    [Browsable(false)]
#endif
    public bool ReplaceJavDbReleaseDate { get; set; } = false;

    private JavDbMetadataSummary GetJavDbMetadataSummary()
    {
        var state = LoadJavDbMetadataState();
        return new JavDbMetadataSummary
        {
            SuccessCount = state.Successes.Count,
            FailureCount = state.Failures.Count,
            LastRunAtUtc = state.LastRunAtUtc,
            LastRunMode = state.LastRunMode
        };
    }

    private JavDbMetadataState LoadJavDbMetadataState()
    {
        return JavDbMetadataStateStore.LoadForRead(
            Plugin.Instance?.JavDbMetadataStatePath,
            () => new JavDbMetadataState
            {
                Successes = JavDbMetadataStateStore.ParseLegacyRecords(JavDbMetadataSuccessRecords),
                Failures = JavDbMetadataStateStore.ParseLegacyRecords(JavDbMetadataFailureRecords)
            });
    }

    private static string FormatJavDbMetadataLastRun(DateTimeOffset lastRunAtUtc)
    {
        return lastRunAtUtc == default
            ? "尚未运行"
            : lastRunAtUtc.ToLocalTime().ToString("yyyy-MM-dd HH:mm:ss");
    }

    private static string FormatJavDbMetadataLastMode(string lastRunMode)
    {
        return lastRunMode switch
        {
            nameof(JavDbMetadataSyncMode.Full) => "全量替换",
            nameof(JavDbMetadataSyncMode.Incremental) => "增量补全",
            nameof(JavDbMetadataSyncMode.Skipped) => "未选择替换项目",
            "EventQueue" => "事件队列",
            _ => "尚未运行"
        };
    }

#if __EMBY__
    [DisplayName("给封面使用角标")]
    [Description("为主图添加中文字幕角标。")]
#endif
    public bool EnableBadges { get; set; } = false;

#if __EMBY__
    [DisplayName("角标地址")]
    [Description("自定义角标地址，建议使用 PNG 格式。（默认值：zimu.png）")]
#endif
    public string BadgeUrl { get; set; } = "zimu.png";

#if __EMBY__
    [DisplayName("主图宽高比")]
    [Description("主图的宽高比，设置为负数时使用默认值。")]
#endif
    public double PrimaryImageRatio { get; set; } = -1;

#if __EMBY__
    [DisplayName("默认图片质量")]
    [Description("JPEG 图片的默认压缩质量，范围为 0 到 100。（默认值：90）")]
    [MinValue(0)]
    [MaxValue(100)]
    [Required]
#endif
    public int DefaultImageQuality { get; set; } = 90;

#if __EMBY__
    [DisplayName("启用影片来源过滤")]
    [Description("过滤并重新排序影片来源的搜索结果。")]
    [Browsable(false)]
#endif
    public bool EnableMovieProviderFilter
    {
        get => true;
        set { }
    }

#if __EMBY__
    [DisplayName("影片刮削源过滤")]
    [Description("勾选需要启用的影片来源；未选择时保留全部来源。")]
    [EditMultilSelect]
    [SelectItemsSource(nameof(MovieProviderOptions))]
#endif
    public string RawMovieProviderFilter
    {
        get => _movieProviderFilter?.Any() == true ? string.Join(',', _movieProviderFilter) : string.Empty;
        set => _movieProviderFilter = value?.Split(',').Select(s => s.Trim()).Where(s => s.Any())
            .Where(provider => !IsJavDbProvider(provider))
            .Distinct(StringComparer.OrdinalIgnoreCase).ToList();
    }

#if __EMBY__
    [DisplayName("启用媒体库自定义刮削源")]
    [Description(
        "启用后，匹配媒体库使用对应来源；媒体库名称匹配会忽略空格和标点。未填写规则时保持全库范围。")]
#endif
    public bool EnableLibraryProviderFilter { get; set; } = false;

#if __EMBY__
    [DisplayName("媒体库自定义刮削源")]
    [Description("格式：媒体库名称:来源1,来源2。每行一个，支持空格和符号。JAVDB 维护任务仅处理已配置媒体库；留空为全库。")]
    [EditMultiline(8)]
#endif
    public string LibraryProviderFilterRules { get; set; } = string.Empty;

#if __EMBY__
    [Browsable(false)]
    public List<EditorSelectOption> MovieProviderOptions
    {
        get
        {
            var providers = new List<string>();
            AddMovieProviders(providers, _movieProviderFilter);
            AddMovieProviders(providers, KnownMovieProviders);

            return providers.Select(provider => new EditorSelectOption
            {
                Name = provider,
                Value = provider,
                IsEnabled = true
            }).ToList();
        }
    }
#endif

    private static readonly string[] KnownMovieProviders =
    {
        "AVBASE",
        "FANZA",
        "DUGA",
        "MGS",
        "Getchu",
        "SOD",
        "FALENO",
        "DAHLIA",
        "AV-LEAGUE",
        "Pcolle",
        "AVE",
        "Caribbeancom",
        "CaribbeancomPR",
        "10musume",
        "1Pondo",
        "HEYZO",
        "TOKYO-HOT",
        "H0930",
        "C0930",
        "H4610",
        "KIN8",
        "PACOPACOMAMA",
        "MURAMURA",
        "MYWIFE",
        "HeyDouga",
        "Gcolle",
        "FC2",
        "FC2PPVDB",
        "fc2hub",
        "Fantia",
        "FantiaPost",
        "MadouQu",
        "7MMTV",
        "MissAV",
        "JavVerse",
        "JavLibrary",
        "JavBus",
        "JAVFREE",
        "123AV",
        "AVMOO",
        "AVSOX",
        "AVFan",
        "Manko",
        "ThePornDBScene",
        "ThePornDBMovie"
    };

    private static void AddMovieProviders(ICollection<string> target, IEnumerable<string> providers)
    {
        foreach (var provider in providers ?? Enumerable.Empty<string>())
        {
            var normalized = provider?.Trim();
            if (!string.IsNullOrEmpty(normalized) &&
                !IsJavDbProvider(normalized) &&
                !target.Contains(normalized, StringComparer.OrdinalIgnoreCase))
            {
                target.Add(normalized);
            }
        }
    }

    public static bool IsJavDbProvider(string provider)
    {
        return string.Equals(provider?.Trim(), "JavDB", StringComparison.OrdinalIgnoreCase);
    }

    public List<string> GetMovieProviderFilter()
    {
        return _movieProviderFilter?
                   .Where(provider => !IsJavDbProvider(provider))
                   .ToList()
               ?? new List<string>();
    }

    public IReadOnlyList<string> GetAllEnabledMovieProviders()
    {
        var configuredProviders = GetMovieProviderFilter();
        return configuredProviders.Any()
            ? configuredProviders
            : KnownMovieProviders;
    }

    public IReadOnlyList<LibraryProviderFilterRule> GetLibraryProviderFilters()
    {
        var rules = new List<LibraryProviderFilterRule>();
        var libraryNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var rawLine in (LibraryProviderFilterRules ?? string.Empty).Split('\n'))
        {
            var line = rawLine.Trim();
            if (!line.Any() || line.StartsWith('#'))
                continue;

            var separatorIndex = line.IndexOfAny(new[] { ':', '：' });
            if (separatorIndex <= 0 || separatorIndex == line.Length - 1)
                continue;

            var libraryName = line[..separatorIndex].Trim();
            var normalizedLibraryName = NormalizeLibraryName(libraryName);
            if (!normalizedLibraryName.Any() || !libraryNames.Add(normalizedLibraryName))
                continue;

            var providers = line[(separatorIndex + 1)..]
                .Split(new[] { ',', '，', ';', '；' },
                    StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                .Where(provider => provider.Any())
                .Where(provider => !IsJavDbProvider(provider))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
            if (!providers.Any())
                continue;

            rules.Add(new LibraryProviderFilterRule(libraryName, providers));
        }

        return rules;
    }

    public static string NormalizeLibraryName(string value)
    {
        var normalized = (value ?? string.Empty).Normalize(NormalizationForm.FormKC);
        var builder = new StringBuilder(normalized.Length);
        var previousWasWhitespace = false;

        foreach (var character in normalized)
        {
            if (char.IsWhiteSpace(character))
            {
                if (!previousWasWhitespace)
                    builder.Append(' ');
                previousWasWhitespace = true;
                continue;
            }

            builder.Append(character);
            previousWasWhitespace = false;
        }

        return builder.ToString().Trim();
    }

    public static string NormalizeLibraryLookupName(string value)
    {
        var normalized = NormalizeLibraryName(value);
        var key = new string(normalized
            .Where(character => char.IsLetterOrDigit(character))
            .Select(char.ToUpperInvariant)
            .ToArray());

        return key.Any() ? key : normalized;
    }

    private List<string> _movieProviderFilter;

#if __EMBY__
    [DisplayName("启用模板")]
#endif
    public bool EnableTemplate { get; set; } = false;

#if __EMBY__
    [DisplayName("名称模板")]
#endif
    public string NameTemplate { get; set; } = DefaultNameTemplate;

#if __EMBY__
    [DisplayName("标语模板")]
#endif
    public string TaglineTemplate { get; set; } = DefaultTaglineTemplate;

    public static string DefaultNameTemplate => "{number} {title}";

    public static string DefaultTaglineTemplate => "配信開始日 {date}";

#if __EMBY__
    [DisplayName("翻译模式")]
#endif
    public TranslationMode TranslationMode { get; set; } = TranslationMode.Disabled;

#if __EMBY__
    [DisplayName("翻译引擎")]
#endif
    public TranslationEngine TranslationEngine { get; set; } = TranslationEngine.Baidu;

#if __EMBY__
    [DisplayName("百度应用 ID")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.Baidu)]
#endif
    public string BaiduAppId { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("百度应用密钥")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.Baidu)]
#endif
    public string BaiduAppKey { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("Google API 密钥")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.Google)]
#endif
    public string GoogleApiKey { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("Google API 地址")]
    [Description("自定义 Google 翻译 API 地址。（可选）")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.Google)]
#endif
    public string GoogleApiUrl { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("DeepL API 密钥")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.DeepL)]
#endif
    public string DeepLApiKey { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("DeepL API 地址")]
    [Description("自定义兼容 DeepL 的 API 地址。（可选）")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.DeepL)]
#endif
    public string DeepLApiUrl { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("API 密钥")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.OpenAi)]
#endif
    public string OpenAiApiKey { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("API 地址")]
    [Description("第三方模型服务的 API 地址。（可选）")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.OpenAi)]
#endif
    public string OpenAiApiUrl { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("模型")]
    [Description("第三方模型服务的模型名称。（可选）")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.OpenAi)]
#endif
    public string OpenAiModel { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("自定义提示词")]
    [Description("用于翻译的自定义系统提示词。留空时使用服务器默认提示词。")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.OpenAi)]
    [EditMultiline(8)]
#endif
    public string OpenAiPrompt { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("只从JAVDB获取其它元数据(建议保持关闭)")]
    [Description("未勾选时从来源站点获取全部可用元数据；勾选后不再从来源站点获取“其它元数据”，只会从JAVDB获取。JAVDB中的流派、标签等信息更规整。")]
#endif
    public bool EnableBasicMetadataOnly { get; set; } = false;

#if __EMBY__
    [DisplayName("其它元数据")]
    [Description("流派由上方「流派来源」开关决定；其它项目可自由选择。")]
    [EditMultilSelect]
    [SelectItemsSource(nameof(JavDbReplacementOptions))]
#endif
    public string RawJavDbReplacementFilter
    {
        get
        {
            var selected = new List<string>();
            if (ReplaceJavDbGenres) selected.Add("genres");
            if (ReplaceJavDbTags) selected.Add("tags");
            if (ReplaceJavDbStudios) selected.Add("studios");
            if (ReplaceJavDbRating) selected.Add("rating");
            return string.Join(',', selected);
        }
        set
        {
            var selected = new HashSet<string>(
                (value ?? string.Empty).Split(',').Select(item => item.Trim()).Where(item => item.Any()),
                StringComparer.OrdinalIgnoreCase);
            ReplaceJavDbGenres = selected.Contains("genres");
            ReplaceJavDbTags = selected.Contains("tags");
            ReplaceJavDbStudios = selected.Contains("studios");
            ReplaceJavDbRating = selected.Contains("rating");
        }
    }

#if __EMBY__
    [Browsable(false)]
    public List<EditorSelectOption> JavDbReplacementOptions => new()
    {
        new EditorSelectOption { Name = "流派(标签)", Value = "genres", IsEnabled = true },
        new EditorSelectOption { Name = "标签(系列)", Value = "tags", IsEnabled = true },
        new EditorSelectOption { Name = "工作室(厂牌,发行商)", Value = "studios", IsEnabled = true },
        new EditorSelectOption { Name = "评分", Value = "rating", IsEnabled = true }
    };
#endif

#if __EMBY__
    [DisplayName("入库时从JAVDB补充其它元数据")]
    [Description("新入库影片自动补充所选元数据。")]
#endif
    public bool EnableJavDbMetadataEventQueue { get; set; } = false;

#if __EMBY__
    [DisplayName("JAVDB 主站域名")]
    [Browsable(false)]
#endif
    public string JavDbPrimaryDomain { get; set; } = "https://javdb.com/";

#if __EMBY__
    [DisplayName("JAVDB API地址")]
    [Browsable(false)]
#endif
    public string JavDbApiUrl { get; set; } = "https://jdforrepam.com/api";

#if __EMBY__
    [DisplayName("JAVDB Authorization")]
    [Description("填写 JAVDB Authorization，例如 Authorization:eyxxxx。")]
#endif
    public string JavDbAuthorization { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("JAVDB 备用域名")]
    [Description("多个域名用英文逗号分隔，按顺序轮询；主站仅用于登录兜底。")]
#endif
    public string JavDbBackupDomains { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("MissAV 备用域名")]
    [Description("主域名不可用时按顺序尝试。多个域名使用英文逗号分隔。")]
    [Browsable(false)]
#endif
    public string MissAvBackupDomains { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("JAVDB 成功记录")]
    [Description("只读统计，最多保留 10000 条。")]
    [ReadOnly(true)]
#endif
    public int JavDbMetadataSuccessCount => GetJavDbMetadataSummary().SuccessCount;

#if __EMBY__
    [DisplayName("JAVDB 失败记录")]
    [Description("只读统计，最多保留 10000 条。")]
    [ReadOnly(true)]
#endif
    public int JavDbMetadataFailureCount => GetJavDbMetadataSummary().FailureCount;

#if __EMBY__
    [Browsable(false)]
#endif
    public string JavDbMetadataFailureEditor { get; set; } = string.Empty;

#if __EMBY__
    [Browsable(false)]
#endif
    public bool JavDbMetadataFailureEditorDirty { get; set; } = false;

#if __EMBY__
    [DisplayName("JAVDB 上次运行")]
    [Description("只读统计，按 Emby 本地时区显示。")]
    [ReadOnly(true)]
#endif
    public string JavDbMetadataLastRun => FormatJavDbMetadataLastRun(GetJavDbMetadataSummary().LastRunAtUtc);

#if __EMBY__
    [DisplayName("JAVDB 上次模式")]
    [Description("只读统计，显示上一次运行模式。")]
    [ReadOnly(true)]
#endif
    public string JavDbMetadataLastMode => FormatJavDbMetadataLastMode(GetJavDbMetadataSummary().LastRunMode);

#if __EMBY__
    [Browsable(false)]
#endif
    public string JavDbMetadataSuccessRecords { get; set; } = string.Empty;

#if __EMBY__
    [Browsable(false)]
#endif
    public string JavDbMetadataFailureRecords { get; set; } = string.Empty;

#if __EMBY__
    [Browsable(false)]
#endif
    public bool JavDbMetadataRecordsInitialized { get; set; } = false;

#if __EMBY__
    [DisplayName("JAVDB 失败任务")]
    [Description("每行一个番号，可手动新增。支持“原番号=实际番号”；删除该行视为完成，成功后会从列表移除。")]
    [EditMultiline(12)]
#endif
    public string JavDbMetadataFailureTaskText
    {
        get
        {
            if (JavDbMetadataFailureEditorDirty)
                return JavDbMetadataFailureEditor ?? string.Empty;

            return JavDbMetadataStateStore.GetFailureEditorText(LoadJavDbMetadataState());
        }
        set
        {
            var text = value ?? string.Empty;
            JavDbMetadataFailureEditor = text;
            var currentText = JavDbMetadataStateStore.GetFailureEditorText(LoadJavDbMetadataState());
            JavDbMetadataFailureEditorDirty = !string.Equals(text, currentText, StringComparison.Ordinal);
        }
    }

#if __EMBY__
    [DisplayName("启用标题替换")]
    [Browsable(false)]
#endif
    public bool EnableTitleSubstitution { get; set; } = false;

#if __EMBY__
    [DisplayName("标题替换表")]
    [Description(
        "每行一条记录，以等号分隔。目标子串留空时将删除来源子串。")]
    [EditMultiline(5)]
    [Browsable(false)]
#endif
    public string TitleRawSubstitutionTable
    {
        get => _titleSubstitutionTable?.ToString();
        set => _titleSubstitutionTable = SubstitutionTable.Parse(value);
    }

    public SubstitutionTable GetTitleSubstitutionTable()
    {
        return _titleSubstitutionTable;
    }

    private SubstitutionTable _titleSubstitutionTable;

#if __EMBY__
    [DisplayName("启用演员替换")]
    [Browsable(false)]
#endif
    public bool EnableActorSubstitution { get; set; } = false;

#if __EMBY__
    [DisplayName("演员替换表")]
    [Description(
        "每行一条记录，以等号分隔。目标演员留空时将删除来源演员。")]
    [EditMultiline(5)]
    [Browsable(false)]
#endif
    public string ActorRawSubstitutionTable
    {
        get => _actorSubstitutionTable?.ToString();
        set => _actorSubstitutionTable = SubstitutionTable.Parse(value);
    }

    public SubstitutionTable GetActorSubstitutionTable()
    {
        return _actorSubstitutionTable;
    }

    private SubstitutionTable _actorSubstitutionTable;

#if __EMBY__
    [DisplayName("启用类型替换")]
    [Browsable(false)]
#endif
    public bool EnableGenreSubstitution { get; set; } = false;

#if __EMBY__
    [DisplayName("类型替换表")]
    [Description(
        "每行一条记录，以等号分隔。目标类型留空时将删除来源类型。")]
    [EditMultiline(5)]
    [Browsable(false)]
#endif
    public string GenreRawSubstitutionTable
    {
        get => _genreSubstitutionTable?.ToString();
        set => _genreSubstitutionTable = SubstitutionTable.Parse(value);
    }

    public SubstitutionTable GetGenreSubstitutionTable()
    {
        return _genreSubstitutionTable;
    }

    private SubstitutionTable _genreSubstitutionTable;
}

public sealed class LibraryProviderFilterRule
{
    public LibraryProviderFilterRule(string libraryName, IReadOnlyList<string> providers)
    {
        LibraryName = libraryName;
        Providers = providers;
    }

    public string LibraryName { get; }

    public IReadOnlyList<string> Providers { get; }
}
