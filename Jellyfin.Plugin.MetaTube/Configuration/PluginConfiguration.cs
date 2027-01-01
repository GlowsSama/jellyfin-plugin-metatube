using System.Text;
using Jellyfin.Plugin.MetaTube.Helpers;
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
    [Description("FlareSolverr 地址：用于 JavLibrary、MissAV、AVMOO、AVSOX、FC2DB、DUGA 等遇到 Cloudflare/反爬时回退，例如 http://flaresolverr:8191/v1。留空表示禁用。")]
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
    [DisplayName("流派合并来源")]
    [Description("逗号分隔的额外来源（最多 5 个），它们的流派会与默认元数据的流派取并集去重；留空表示只使用默认元数据。")]
#endif
    public string GenreMergeProviders { get; set; } = string.Empty;

#if __EMBY__
    [DisplayName("流派跟随默认元数据")]
    [Description("始终启用：流派始终包含默认元数据的流派，额外来源在此基础上合并。")]
#endif
    public bool GenreFollowDefault { get; set; } = true;

#if __EMBY__
    [DisplayName("首页演员")]
    [Description("在 Emby 首页显示演员。")]
#endif
    public bool EnableActorWall { get; set; } = false;

#if __EMBY__
    [DisplayName("演员写真")]
    [Description("在 Emby 演员详情页显示写真。")]
#endif
    public bool EnableActorStills { get; set; } = false;

#if __EMBY__
    [DisplayName("首页美化")]
    [Description("启用 emby-crx 风格首页美化（横幅、媒体库封面等）。")]
#endif
    public bool EnableHomeBeautify { get; set; } = false;

#if __EMBY__
    [DisplayName("首页美化-媒体库悬浮显示库名")]
    [Description("首页媒体库封面鼠标悬浮时居中显示库名。")]
#endif
    public bool EnableHomeBeautifyLibraryTitle { get; set; } = false;

#if __EMBY__
    [DisplayName("首页横幅倒影过渡")]
    [Description("在首页顶部横幅底边下方显示随轮播同步滑动的柔光倒影，向下渐隐融入页面底色。")]
#endif
    public bool EnableBannerReflection { get; set; } = true;

#if __EMBY__
    [DisplayName("详情页美化")]
    [Description("启用详情页圆角、背景模糊、信息标签等样式优化。")]
#endif
    public bool EnableDetailBeautify { get; set; } = false;

#if __EMBY__
    [DisplayName("外置播放器")]
    [Description("在影片详情页添加 PotPlayer/VLC/MPV 等外置播放器按钮。")]
#endif
    public bool EnableExternalPlayer { get; set; } = false;

#if __EMBY__
    [DisplayName("弹幕库")]
    [Description("在视频播放页加载弹弹 Play 弹幕（已适配 Emby 4.10）。")]
#endif
    public bool EnableDanmaku { get; set; } = false;

#if __EMBY__
    [DisplayName("演员浏览")]
    [Description("启用媒体库演员标签页。")]
#endif
    public bool EnableLibraryActorTab { get; set; } = false;

#if __EMBY__
    [DisplayName("流派与标签浏览")]
    [Description("启用媒体库流派 / 标签标签页及双风格显示。")]
#endif
    public bool EnableLibraryGenreTagTabs { get; set; } = false;

#if __EMBY__
    [DisplayName("外置播放器按钮")]
    [Description("启用的外置播放器按钮 ID 列表（逗号分隔）；留空表示全部启用。")]
    [Browsable(false)]
#endif
    public string ExternalPlayerButtons { get; set; } = "embyPot,embyIINA,embyMPV,embyInfuse,embySenPlayer";

#if __EMBY__
    [DisplayName("用户增强设置")]
    [Description("按用户保存的增强设置（JSON），例如演员和写真开关。")]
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
    [Description("用于演员写真的 AVDB 服务地址，例如 http://192.168.2.3:9444。留空则回退 MetaTube 图片。")]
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
            .Select(item => MigrateLegacyProviderName(item))
            .Where(item => item.Length > 0)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(5)
            .ToList();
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
            .Select(MigrateLegacyProviderName)
            .Where(provider => provider.Any())
            .Distinct(StringComparer.OrdinalIgnoreCase).ToList();
    }

#if __EMBY__
    [DisplayName("影片刮削源顺序")]
    [Description("配置页来源列表的显示顺序（内部使用）。")]
    [Browsable(false)]
#endif
    public string MovieProviderOrder
    {
        get => _movieProviderOrder;
        set => _movieProviderOrder = string.Join(",", (value ?? string.Empty)
            .Split(',')
            .Select(s => s.Trim())
            .Where(s => s.Length > 0)
            .Select(MigrateLegacyProviderName)
            .Where(s => s.Length > 0)
            .Distinct(StringComparer.OrdinalIgnoreCase));
    }

#if __EMBY__
    [DisplayName("启用媒体库自定义刮削源")]
    [Description(
        "启用后，匹配媒体库使用对应来源；媒体库名称匹配会忽略空格和标点。未填写规则时保持全库范围。")]
#endif
    public bool EnableLibraryProviderFilter { get; set; } = false;

#if __EMBY__
    [DisplayName("媒体库自定义刮削源")]
    [Description("格式：媒体库名称:来源1,来源2。每行一个，支持空格和符号；留空为全库。")]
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

    private static readonly string[] DefaultMovieProviders =
    {
        "FANZA",
        "MGS",
        "SOD",
        "FALENO",
        "DAHLIA",
        "Caribbeancom",
        "CaribbeancomPR",
        "1Pondo",
        "TOKYO-HOT",
        "PACOPACOMAMA",
        "10musume",
        "H0930",
        "C0930",
        "H4610",
        "MYWIFE",
        "MURAMURA",
        "KIN8",
        "HeyDouga",
        "Jav321",
        "7MMTV",
        "AVBASE",
        "JavArchive",
        "JavBus",
        "AVFan",
        "Manko"
    };

    private static readonly string[] KnownMovieProviders =
    {
        "FANZA",
        "MGS",
        "SOD",
        "FALENO",
        "DAHLIA",
        "DUGA",
        "Caribbeancom",
        "CaribbeancomPR",
        "1Pondo",
        "HEYZO",
        "TOKYO-HOT",
        "PACOPACOMAMA",
        "10musume",
        "H0930",
        "C0930",
        "H4610",
        "MYWIFE",
        "MURAMURA",
        "KIN8",
        "HeyDouga",
        "Gcolle",
        "Pcolle",
        "Fantia",
        "FantiaPost",
        "Getchu",
        "FC2",
        "JavTen",
        "FC2HUB",
        "FC2DB",
        "FC2CMADB",
        "Madou",
        "MadouQu",
        "Jav321",
        "7MMTV",
        "AVBASE",
        "JavArchive",
        "JavBus",
        "AVFan",
        "Manko",
        "JavLibrary",
        "MissAV",
        "123AV",
        "JAVFREE",
        "FreeJavBT",
        "AVMOO",
        "AVSOX",
        "HBOX",
        "AVE",
        "Airav",
        "XChina"
    };

    private static readonly Dictionary<string, string> MovieProviderDisplayNames =
        new(StringComparer.OrdinalIgnoreCase)
        {
            ["FC2HUB"] = "FC2HUB(博客站)",
            ["JavTen"] = "FC2HUB",
            ["XChina"] = "小黄书"
        };

    public static string GetMovieProviderDisplayName(string provider)
    {
        if (string.IsNullOrWhiteSpace(provider))
            return provider ?? string.Empty;

        var key = provider.Trim();
        return MovieProviderDisplayNames.TryGetValue(key, out var displayName) ? displayName : key;
    }

    private static void AddMovieProviders(ICollection<string> target, IEnumerable<string> providers)
    {
        foreach (var provider in providers ?? Enumerable.Empty<string>())
        {
            var normalized = MigrateLegacyProviderName(provider);
            if (!string.IsNullOrEmpty(normalized) &&
                !target.Contains(normalized, StringComparer.OrdinalIgnoreCase))
            {
                target.Add(normalized);
            }
        }
    }

    public List<string> GetMovieProviderFilter()
    {
        return _movieProviderFilter?
            .Select(MigrateLegacyProviderName)
            .Where(provider => provider.Length > 0)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList() ?? new List<string>();
    }

    public IReadOnlyList<string> GetAllEnabledMovieProviders()
    {
        var configuredProviders = GetMovieProviderFilter();
        return configuredProviders.Any()
            ? configuredProviders
            : DefaultMovieProviders;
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
                .Select(MigrateLegacyProviderName)
                .Where(provider => provider.Any())
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
            if (!providers.Any())
                continue;

            rules.Add(new LibraryProviderFilterRule(libraryName, providers));
        }

        return rules;
    }

    private static string MigrateLegacyProviderName(string provider)
    {
        var normalized = provider?.Trim();

        // 非影片源（纯演员源 AV-LEAGUE，或后端未注册的 ThePornDB）直接剔除，
        // 避免旧配置里的历史勾选继续触发不存在的影片来源。
        if (string.IsNullOrEmpty(normalized))
            return string.Empty;
        if (string.Equals(normalized, "AV-LEAGUE", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(normalized, "ThePornDB", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(normalized, "ThePornDBScene", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(normalized, "ThePornDBMovie", StringComparison.OrdinalIgnoreCase))
            return string.Empty;
        if (string.Equals(normalized, "FC2PPVDB", StringComparison.OrdinalIgnoreCase))
            return "FC2CMADB";
        if (string.Equals(normalized, "fc2hub", StringComparison.OrdinalIgnoreCase))
            return "FC2HUB";
        foreach (var known in KnownMovieProviders)
        {
            if (string.Equals(normalized, known, StringComparison.OrdinalIgnoreCase))
                return known;
        }
        return normalized;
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
    private string _movieProviderOrder = string.Empty;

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

    public static string DefaultTaglineTemplate => string.Empty;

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
    [DisplayName("接口")]
    [Description("AI 服务使用的接口格式。")]
    [VisibleCondition(nameof(TranslationEngine), ValueCondition.IsEqual, TranslationEngine.OpenAi)]
#endif
    public string OpenAiApiFormat { get; set; } = "ChatCompletions";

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
    [DisplayName("MissAV 备用域名")]
    [Description("主域名不可用时按顺序尝试。多个域名使用英文逗号分隔。")]
    [Browsable(false)]
#endif
    public string MissAvBackupDomains { get; set; } = string.Empty;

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
