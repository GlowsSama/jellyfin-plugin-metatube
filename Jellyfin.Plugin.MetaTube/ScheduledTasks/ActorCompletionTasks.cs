using Jellyfin.Plugin.MetaTube.ActorTools;
using Jellyfin.Plugin.MetaTube.Extensions;
using MediaBrowser.Common.Configuration;
using MediaBrowser.Controller.Library;
using MediaBrowser.Model.Tasks;
#if __EMBY__
using MediaBrowser.Model.Logging;
#else
using Microsoft.Extensions.Logging;
#endif

namespace Jellyfin.Plugin.MetaTube.ScheduledTasks;

public sealed class ActorAvatarCompletionTask : IScheduledTask
{
    private readonly ILibraryManager _libraryManager;
    private readonly string _imageDirectory;
#if __EMBY__
    private readonly ILogger _logger;

    public ActorAvatarCompletionTask(ILogManager logManager, ILibraryManager libraryManager,
        IApplicationPaths applicationPaths)
    {
        _logger = logManager.CreateLogger<ActorAvatarCompletionTask>();
        _libraryManager = libraryManager;
        _imageDirectory = Path.Combine(applicationPaths.PluginConfigurationsPath, "metatube-actor-images");
    }
#else
    private readonly ILogger<ActorAvatarCompletionTask> _logger;

    public ActorAvatarCompletionTask(ILogger<ActorAvatarCompletionTask> logger, ILibraryManager libraryManager,
        IApplicationPaths applicationPaths)
    {
        _logger = logger;
        _libraryManager = libraryManager;
        _imageDirectory = Path.Combine(applicationPaths.PluginConfigurationsPath, "metatube-actor-images");
    }
#endif

    public string Key => $"{Plugin.ProviderName}ActorAvatarCompletion";

    public string Name =>
#if __EMBY__
        "补全无头像演员的头像";
#else
        "Complete Missing Actor Avatars";
#endif

    public string Description =>
#if __EMBY__
        "为媒体库中没有头像的演员从 MetaTube 搜索并补全头像。";
#else
        "Fills missing primary images for actors from MetaTube.";
#endif

    public string Category => Plugin.ProviderName;

    public IEnumerable<TaskTriggerInfo> GetDefaultTriggers()
    {
        yield return new TaskTriggerInfo
        {
#if __EMBY__
            Type = TaskTriggerInfo.TriggerDaily,
#else
            Type = TaskTriggerInfoType.DailyTrigger,
#endif
            TimeOfDayTicks = TimeSpan.FromHours(3).Ticks
        };
    }

#if __EMBY__
    public async Task Execute(CancellationToken cancellationToken, IProgress<double> progress)
#else
    public async Task ExecuteAsync(IProgress<double> progress, CancellationToken cancellationToken)
#endif
    {
        await Task.Yield();
        progress?.Report(0);
        LogInfo("开始补全无头像演员的头像");
        var updated = await ActorCompletionService.CompleteAvatarsAsync(
            _libraryManager, _imageDirectory, LogInfo, cancellationToken, progress).ConfigureAwait(false);
        LogInfo($"补全无头像演员头像完成 | 更新={updated}");
        progress?.Report(100);
    }

    private void LogInfo(string message)
    {
#if __EMBY__
        _logger.Info("{0}", message);
#else
        _logger.LogInformation("{0}", message);
#endif
    }
}

public sealed class ActorBioCompletionTask : IScheduledTask
{
    private readonly ILibraryManager _libraryManager;
#if __EMBY__
    private readonly ILogger _logger;

    public ActorBioCompletionTask(ILogManager logManager, ILibraryManager libraryManager)
    {
        _logger = logManager.CreateLogger<ActorBioCompletionTask>();
        _libraryManager = libraryManager;
    }
#else
    private readonly ILogger<ActorBioCompletionTask> _logger;

    public ActorBioCompletionTask(ILogger<ActorBioCompletionTask> logger, ILibraryManager libraryManager)
    {
        _logger = logger;
        _libraryManager = libraryManager;
    }
#endif

    public string Key => $"{Plugin.ProviderName}ActorBioCompletion";

    public string Name =>
#if __EMBY__
        "补全演员简介";
#else
        "Complete Actor Biographies";
#endif

    public string Description =>
#if __EMBY__
        "为媒体库中没有简介的演员补全简介（优先使用演员映射表，其次 MetaTube）。";
#else
        "Fills missing actor biographies from the actor mapping table or MetaTube.";
#endif

    public string Category => Plugin.ProviderName;

    public IEnumerable<TaskTriggerInfo> GetDefaultTriggers()
    {
        yield return new TaskTriggerInfo
        {
#if __EMBY__
            Type = TaskTriggerInfo.TriggerDaily,
#else
            Type = TaskTriggerInfoType.DailyTrigger,
#endif
            TimeOfDayTicks = TimeSpan.FromHours(4).Ticks
        };
    }

#if __EMBY__
    public async Task Execute(CancellationToken cancellationToken, IProgress<double> progress)
#else
    public async Task ExecuteAsync(IProgress<double> progress, CancellationToken cancellationToken)
#endif
    {
        await Task.Yield();
        progress?.Report(0);
        LogInfo("开始补全演员简介");
        var updated = await ActorCompletionService.CompleteBiosAsync(
            _libraryManager, LogInfo, cancellationToken, progress).ConfigureAwait(false);
        LogInfo($"补全演员简介完成 | 更新={updated}");
        progress?.Report(100);
    }

    private void LogInfo(string message)
    {
#if __EMBY__
        _logger.Info("{0}", message);
#else
        _logger.LogInformation("{0}", message);
#endif
    }
}
