using MediaBrowser.Controller.Library;
#if __EMBY__
using MediaBrowser.Controller.Net;
#endif

namespace Jellyfin.Plugin.MetaTube.ActorTools;

public static class ActorRuntime
{
    public static ILibraryManager LibraryManager { get; private set; }
    public static IUserManager UserManager { get; private set; }
    public static IUserDataManager UserDataManager { get; private set; }
    public static Action<string> Log { get; private set; }
#if __EMBY__
    public static IAuthorizationContext AuthorizationContext { get; private set; }

    public static void Initialize(ILibraryManager libraryManager, IUserManager userManager,
        IUserDataManager userDataManager, Action<string> log, IAuthorizationContext authorizationContext)
    {
        LibraryManager = libraryManager;
        UserManager = userManager;
        UserDataManager = userDataManager;
        Log = log;
        AuthorizationContext = authorizationContext;
    }
#endif

    public static void Initialize(ILibraryManager libraryManager, IUserManager userManager,
        IUserDataManager userDataManager, Action<string> log)
    {
        LibraryManager = libraryManager;
        UserManager = userManager;
        UserDataManager = userDataManager;
        Log = log;
    }

    public static void WriteLog(string message)
    {
        try
        {
            Log?.Invoke(message);
        }
        catch
        {
        }
    }
}
