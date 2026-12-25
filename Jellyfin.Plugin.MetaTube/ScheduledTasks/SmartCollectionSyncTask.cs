using Jellyfin.Plugin.MetaTube.Extensions;
using Jellyfin.Plugin.MetaTube.SmartCollections;
using MediaBrowser.Model.Tasks;
#if __EMBY__
using MediaBrowser.Model.Logging;
#else
using Microsoft.Extensions.Logging;
#endif

namespace Jellyfin.Plugin.MetaTube.ScheduledTasks;

public sealed class SmartCollectionSyncTask : IScheduledTask
{
#if __EMBY__
    private readonly ILogger _logger;

    public SmartCollectionSyncTask(ILogManager logManager)
    {
        _logger = logManager.CreateLogger<SmartCollectionSyncTask>();
    }
#else
    private readonly ILogger<SmartCollectionSyncTask> _logger;

    public SmartCollectionSyncTask(ILogger<SmartCollectionSyncTask> logger)
    {
        _logger = logger;
    }
#endif

    public string Key => "MetaTubeSmartCollectionSync";

    public string Name => "同步智能收藏";

    public string Description => "手动全量同步智能收藏；自动同步由各收藏卡片的同步设置（实时/定时/Cron）控制。";

    public string Category => Plugin.ProviderName;

    public IEnumerable<TaskTriggerInfo> GetDefaultTriggers()
    {
        // 不再默认每 6 小时全局跑一遍，避免与各收藏独立的定时/Cron 策略重复触发。
        yield break;
    }

#if __EMBY__
    public Task Execute(CancellationToken cancellationToken, IProgress<double> progress)
#else
    public Task ExecuteAsync(IProgress<double> progress, CancellationToken cancellationToken)
#endif
    {
        progress?.Report(0);
#if __EMBY__
        _logger.Info("同步智能收藏任务开始");
#else
        _logger.LogInformation("同步智能收藏任务开始");
#endif
        return SmartCollectionEngine.SyncAllAsync(cancellationToken);
    }
}
