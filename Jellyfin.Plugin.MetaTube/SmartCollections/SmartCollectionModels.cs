using System.Text.Json.Serialization;

namespace Jellyfin.Plugin.MetaTube.SmartCollections;

public sealed class SmartCollectionsState
{
    public int Version { get; set; } = 1;

    public string RequestId { get; set; } = string.Empty;

    public string ImportRequestId { get; set; } = string.Empty;

    public List<SmartCollectionDefinition> Items { get; set; } = new();
}

public sealed class SmartCollectionDefinition
{
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    // 上次发送给 AI 生成规则的自然语言描述，供再次编辑时回显。
    public string AiPrompt { get; set; } = string.Empty;

    public bool Enabled { get; set; } = true;

    public SmartRuleNode Rules { get; set; } = new() { Match = "all", Children = new() };

    public bool HasLimit { get; set; }

    public int MaxItems { get; set; }

    public string OrderBy { get; set; } = "releaseDateDesc";

    public string ShufflePeriod { get; set; } = "none";

    public string UserId { get; set; } = string.Empty;

    // 同步策略：realtime（媒体库变动后自动）、interval（按分钟间隔定时）、cron（5 段 Cron 表达式）。
    public string SyncMode { get; set; } = "realtime";

    public int SyncIntervalMinutes { get; set; } = 60;

    public string SyncCron { get; set; } = "0 */6 * * *";

    // 前端单条手动「同步」请求标记：仅变化的那条会被立即同步，不影响其它收藏。
    public string SyncRequestId { get; set; } = string.Empty;

    // 下面这些字段由服务端同步后回写，供设置页显示状态。
    public string CollectionId { get; set; } = string.Empty;

    public List<string> ItemIds { get; set; } = new();

    public int LastCount { get; set; }

    public int LastMovieCount { get; set; }

    public int LastSeriesCount { get; set; }

    public string LastSyncAt { get; set; } = string.Empty;

    public string LastStatus { get; set; } = string.Empty;

    public string LastShuffleAt { get; set; } = string.Empty;
}

public sealed class SmartRuleNode
{
    // 分组节点：Match = all / any，Children 为子节点。
    public string Match { get; set; }

    public List<SmartRuleNode> Children { get; set; }

    // 条件节点：Field / Op / Value / Value2。
    public string Field { get; set; }

    public string Op { get; set; }

    public string Value { get; set; }

    public string Value2 { get; set; }

    [JsonIgnore]
    public bool IsGroup => !string.IsNullOrEmpty(Match);
}
