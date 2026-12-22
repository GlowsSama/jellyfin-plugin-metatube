using System.Net.Http.Headers;
using System.Text.RegularExpressions;
using Jellyfin.Plugin.MetaTube.Metadata;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Library;
using MediaBrowser.Model.Entities;
#if !__EMBY__
using Jellyfin.Data.Enums;
#endif

namespace Jellyfin.Plugin.MetaTube.ActorTools;

internal static class ActorCompletionService
{
    private static readonly HttpClient Http = new(new SocketsHttpHandler
    {
        ConnectTimeout = TimeSpan.FromSeconds(30),
        PooledConnectionLifetime = TimeSpan.FromMinutes(5)
    })
    {
        Timeout = TimeSpan.FromSeconds(60)
    };

    private sealed class ActorLookupResult
    {
        public string Provider { get; set; } = string.Empty;
        public string Id { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string[] Images { get; set; } = Array.Empty<string>();
        public string Summary { get; set; } = string.Empty;
        public string[] Aliases { get; set; } = Array.Empty<string>();
    }

    public static async Task<int> CompleteAvatarsAsync(ILibraryManager libraryManager, string imageDirectory,
        Action<string> log, CancellationToken cancellationToken, IProgress<double> progress)
    {
        var actors = await GetLibraryActorsAsync(libraryManager, cancellationToken).ConfigureAwait(false);
        var targets = actors.Where(person => !HasPrimaryImage(person)).ToList();
        var updated = 0;

        for (var index = 0; index < targets.Count; index++)
        {
            cancellationToken.ThrowIfCancellationRequested();
            progress?.Report(targets.Count == 0 ? 100 : (double)index / targets.Count * 100);
            var person = targets[index];
            try
            {
                var lookup = await LookupActorAsync(person.Name, false, true, cancellationToken).ConfigureAwait(false);
                if (lookup == null || lookup.Images == null || lookup.Images.Length == 0)
                {
                    continue;
                }

                if (await DownloadAndAttachImageAsync(person, lookup, imageDirectory, libraryManager, cancellationToken)
                        .ConfigureAwait(false))
                {
                    updated++;
                    log?.Invoke($"补全演员头像 | {person.Name}");
                }
            }
            catch (OperationCanceledException)
            {
                throw;
            }
            catch (Exception exception)
            {
                log?.Invoke($"补全演员头像失败 | {person.Name} | {exception.Message}");
            }

            await Task.Delay(100, cancellationToken).ConfigureAwait(false);
        }

        progress?.Report(100);
        return updated;
    }

    public static async Task<int> CompleteBiosAsync(ILibraryManager libraryManager, Action<string> log,
        CancellationToken cancellationToken, IProgress<double> progress)
    {
        var actors = await GetLibraryActorsAsync(libraryManager, cancellationToken).ConfigureAwait(false);
        var targets = actors.Where(person => string.IsNullOrWhiteSpace(person.Overview)).ToList();
        var updated = 0;

        for (var index = 0; index < targets.Count; index++)
        {
            cancellationToken.ThrowIfCancellationRequested();
            progress?.Report(targets.Count == 0 ? 100 : (double)index / targets.Count * 100);
            var person = targets[index];
            try
            {
                var bio = string.Empty;
                var mapping = ActorMappingStore.Find(person.Name);
                if (mapping != null && !string.IsNullOrWhiteSpace(mapping.Bio))
                {
                    bio = NormalizeBio(mapping.Bio);
                }

                if (string.IsNullOrWhiteSpace(bio))
                {
                    var lookup = await LookupActorAsync(person.Name, true, false, cancellationToken).ConfigureAwait(false);
                    if (lookup != null && !string.IsNullOrWhiteSpace(lookup.Summary))
                    {
                        bio = NormalizeBio(lookup.Summary);
                    }
                }

                if (string.IsNullOrWhiteSpace(bio))
                {
                    continue;
                }

                person.Overview = bio;
                await SavePersonAsync(person, libraryManager, cancellationToken).ConfigureAwait(false);
                updated++;
                log?.Invoke($"补全演员简介 | {person.Name}");
            }
            catch (OperationCanceledException)
            {
                throw;
            }
            catch (Exception exception)
            {
                log?.Invoke($"补全演员简介失败 | {person.Name} | {exception.Message}");
            }
        }

        progress?.Report(100);
        return updated;
    }

    private static async Task<List<Person>> GetLibraryActorsAsync(ILibraryManager libraryManager,
        CancellationToken cancellationToken)
    {
        var actorNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var videos = libraryManager.GetItemList(new InternalItemsQuery
        {
            MediaTypes = new[] { MediaType.Video },
            Recursive = true,
#if __EMBY__
            IncludeItemTypes = new[] { "Movie", "Episode", "Video", "MusicVideo" }
#else
            IncludeItemTypes = new[] { BaseItemKind.Movie, BaseItemKind.Episode, BaseItemKind.Video, BaseItemKind.MusicVideo }
#endif
        }) ?? Array.Empty<BaseItem>();

        foreach (var video in videos)
        {
            cancellationToken.ThrowIfCancellationRequested();
            try
            {
#if __EMBY__
                var people = libraryManager.GetItemPeople(video);
#else
                var people = libraryManager.GetPeople(video);
#endif
                if (people == null)
                {
                    continue;
                }

                foreach (var person in people)
                {
                    if (person == null)
                    {
                        continue;
                    }

#if __EMBY__
                    if (person.Type != PersonType.Actor && person.Type != PersonType.GuestStar)
#else
                    if (person.Type != PersonKind.Actor && person.Type != PersonKind.GuestStar)
#endif
                    {
                        continue;
                    }

                    var name = (person.Name ?? string.Empty).Trim();
                    if (name.Length > 0)
                    {
                        actorNames.Add(name);
                    }
                }
            }
            catch
            {
            }
        }

        if (actorNames.Count == 0)
        {
            return new List<Person>();
        }

        var persons = libraryManager.GetItemList(new InternalItemsQuery
        {
#if __EMBY__
            IncludeItemTypes = new[] { "Person" },
#else
            IncludeItemTypes = new[] { BaseItemKind.Person },
#endif
            Recursive = true
        }) ?? Array.Empty<BaseItem>();

        return persons
            .OfType<Person>()
            .Where(person => !string.IsNullOrWhiteSpace(person.Name) && actorNames.Contains(person.Name.Trim()))
            .GroupBy(person => person.Id)
            .Select(group => group.First())
            .OrderBy(person => person.Name, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    private static async Task<ActorLookupResult> LookupActorAsync(string name, bool wantSummary, bool wantImages,
        CancellationToken cancellationToken)
    {
        var queries = BuildSearchQueries(name);
        foreach (var query in queries)
        {
            List<ActorSearchResult> results;
            try
            {
                results = await ApiClient.SearchActorAsync(query, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                throw;
            }
            catch
            {
                continue;
            }

            if (results == null || results.Count == 0)
            {
                continue;
            }

            var normalized = NormalizeName(name);
            var ordered = results
                .Where(result => result != null &&
                                 !string.IsNullOrWhiteSpace(result.Provider) &&
                                 !string.IsNullOrWhiteSpace(result.Id))
                .OrderByDescending(result =>
                    string.Equals(NormalizeName(result.Name), normalized, StringComparison.OrdinalIgnoreCase))
                .ThenBy(result => string.Equals(result.Provider, "Gfriends", StringComparison.OrdinalIgnoreCase) ? 0 : 1)
                .Take(8)
                .ToList();

            foreach (var result in ordered)
            {
                cancellationToken.ThrowIfCancellationRequested();
                var candidate = new ActorLookupResult
                {
                    Provider = result.Provider,
                    Id = result.Id,
                    Name = result.Name ?? string.Empty,
                    Images = result.Images ?? Array.Empty<string>()
                };

                var needsDetail = (wantSummary && string.IsNullOrWhiteSpace(candidate.Summary)) ||
                                  (wantImages && candidate.Images.Length == 0);
                if (needsDetail)
                {
                    try
                    {
                        var info = await ApiClient.GetActorInfoAsync(result.Provider, result.Id, true, cancellationToken)
                            .ConfigureAwait(false);
                        if (info != null)
                        {
                            candidate.Summary = info.Summary ?? string.Empty;
                            if (info.Images != null && info.Images.Length > 0)
                            {
                                candidate.Images = info.Images;
                            }

                            candidate.Aliases = info.Aliases ?? Array.Empty<string>();
                        }
                    }
                    catch (OperationCanceledException)
                    {
                        throw;
                    }
                    catch
                    {
                    }
                }

                if (wantSummary && !string.IsNullOrWhiteSpace(candidate.Summary))
                {
                    return candidate;
                }

                if (wantImages && candidate.Images.Length > 0)
                {
                    return candidate;
                }
            }
        }

        return null;
    }

    private static List<string> BuildSearchQueries(string name)
    {
        var queries = new List<string>();
        void Add(string value)
        {
            var text = (value ?? string.Empty).Trim();
            if (text.Length == 0)
            {
                return;
            }

            if (!queries.Any(existing => string.Equals(existing, text, StringComparison.OrdinalIgnoreCase)))
            {
                queries.Add(text);
            }
        }

        Add(name);
        var trimmed = (name ?? string.Empty).Trim();
        var match = Regex.Match(trimmed, @"^(.*?)[（(【\[［](.*?)[）)】\]］]\s*$");
        if (match.Success)
        {
            Add(match.Groups[1].Value);
            Add(match.Groups[2].Value);
        }

        try
        {
            var mapping = ActorMappingStore.Find(name);
            if (mapping != null)
            {
                Add(mapping.Canonical);
                foreach (var alias in mapping.Names ?? new List<string>())
                {
                    Add(alias);
                }
            }
        }
        catch
        {
        }

        return queries.Take(4).ToList();
    }

    private static string NormalizeName(string value)
    {
        return Regex.Replace((value ?? string.Empty).Trim(), @"\s+", string.Empty).ToLowerInvariant();
    }

    private static string NormalizeBio(string value)
    {
        var text = (value ?? string.Empty).Trim();
        if (text.Length == 0)
        {
            return string.Empty;
        }

        text = Regex.Replace(text, @"(?i)<br\s*/?>|</p>", "\n");
        text = Regex.Replace(text, @"<[^>]+>", string.Empty);
        text = System.Net.WebUtility.HtmlDecode(text);
        text = Regex.Replace(text, @"[ \t]+\n", "\n");
        text = Regex.Replace(text, @"\n{3,}", "\n\n");
        return text.Trim();
    }

    private static bool HasPrimaryImage(BaseItem person)
    {
        try
        {
            return person.HasImage(ImageType.Primary, 0);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<bool> DownloadAndAttachImageAsync(Person person, ActorLookupResult lookup,
        string imageDirectory, ILibraryManager libraryManager, CancellationToken cancellationToken)
    {
        var sourceUrl = lookup.Images[0];
        var proxyUrl = ApiClient.GetPrimaryImageApiUrl(lookup.Provider, lookup.Id, sourceUrl, 0.5, true);
        byte[] bytes = null;
        string contentType = null;

        foreach (var url in new[] { sourceUrl, proxyUrl })
        {
            try
            {
                using var request = new HttpRequestMessage(HttpMethod.Get, url);
                request.Headers.TryAddWithoutValidation("User-Agent", $"MetaTube/{Plugin.Instance?.Version}");
                var token = Plugin.Instance?.Configuration?.Token;
                if (!string.IsNullOrWhiteSpace(token))
                {
                    request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
                }

                using var response = await Http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, cancellationToken)
                    .ConfigureAwait(false);
                if (!response.IsSuccessStatusCode)
                {
                    continue;
                }

                contentType = response.Content.Headers.ContentType?.MediaType;
                bytes = await response.Content.ReadAsByteArrayAsync(cancellationToken).ConfigureAwait(false);
                if (bytes != null && bytes.Length > 0)
                {
                    break;
                }
            }
            catch (OperationCanceledException)
            {
                throw;
            }
            catch
            {
            }
        }

        if (bytes == null || bytes.Length == 0)
        {
            return false;
        }

        var extension = contentType switch
        {
            "image/png" => ".png",
            "image/webp" => ".webp",
            "image/gif" => ".gif",
            _ => ".jpg"
        };

        Directory.CreateDirectory(imageDirectory);
        var path = Path.Combine(imageDirectory, person.Id.ToString("N") + extension);
        var tempPath = path + ".tmp";
        await File.WriteAllBytesAsync(tempPath, bytes, cancellationToken).ConfigureAwait(false);
        if (File.Exists(path))
        {
            File.Delete(path);
        }

        File.Move(tempPath, path);
        person.SetImage(new ItemImageInfo
        {
            Path = path,
            Type = ImageType.Primary,
#if __EMBY__
            DateModified = DateTimeOffset.UtcNow
#endif
        }, 0);
        await SavePersonAsync(person, libraryManager, cancellationToken).ConfigureAwait(false);
        return true;
    }

    private static async Task SavePersonAsync(Person person, ILibraryManager libraryManager,
        CancellationToken cancellationToken)
    {
#if __EMBY__
        libraryManager.UpdateItem(person, person, ItemUpdateType.MetadataEdit, null);
        await Task.CompletedTask.ConfigureAwait(false);
#else
        await libraryManager.UpdateItemAsync(person, person, ItemUpdateType.MetadataEdit, cancellationToken)
            .ConfigureAwait(false);
#endif
    }
}
