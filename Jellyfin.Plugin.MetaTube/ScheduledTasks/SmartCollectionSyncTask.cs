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

    public string Description => "按规则重新计算并同步 MetaTube 的智能收藏合集。";

    public string Category => Plugin.ProviderName;

    public IEnumerable<TaskTriggerInfo> GetDefaultTriggers()
    {
        yield return new TaskTriggerInfo
        {
#if __EMBY__
            Type = TaskTriggerInfo.TriggerInterval,
#else
            Type = TaskTriggerInfoType.IntervalTrigger,
#endif
            IntervalTicks = TimeSpan.FromHours(6).Ticks
        };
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
