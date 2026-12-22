using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;
using Jellyfin.Plugin.MetaTube.Configuration;

namespace Jellyfin.Plugin.MetaTube.ActorTools;

public static class ActorNameMapping
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    public sealed class AliasGroup
    {
        public string Name { get; set; } = string.Empty;
        public List<string> Aliases { get; set; } = new();
    }

    public sealed class AliasState
    {
        public int Version { get; set; } = 1;
        public List<AliasGroup> Groups { get; set; } = new();
    }

    public static AliasState Parse(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return new AliasState();
        }

        try
        {
            var state = JsonSerializer.Deserialize<AliasState>(json, JsonOptions) ?? new AliasState();
            state.Groups ??= new List<AliasGroup>();
            return state;
        }
        catch
        {
            return new AliasState();
        }
    }

    public static string Serialize(AliasState state)
    {
        return JsonSerializer.Serialize(state ?? new AliasState(), JsonOptions);
    }

    private static string Normalize(string name)
    {
        return string.Join(" ", (name ?? string.Empty).Split((char[])null,
            StringSplitOptions.RemoveEmptyEntries)).Trim();
    }

    public static bool Matches(string candidate, string name)
    {
        return string.Equals(Normalize(candidate), Normalize(name), StringComparison.OrdinalIgnoreCase);
    }

    public static AliasGroup FindGroup(AliasState state, string name)
    {
        if (state?.Groups == null || string.IsNullOrWhiteSpace(name))
        {
            return null;
        }

        return state.Groups.FirstOrDefault(group =>
            Matches(group.Name, name) || (group.Aliases ?? new List<string>()).Any(alias => Matches(alias, name)));
    }

    public static string Resolve(PluginConfiguration configuration, string name)
    {
        if (configuration == null || string.IsNullOrWhiteSpace(name))
        {
            return name;
        }

        var state = Parse(configuration.ActorAliasMappings);
        var group = FindGroup(state, name);
        return group != null && !string.IsNullOrWhiteSpace(group.Name) ? group.Name : name;
    }

    public static RenameOutcome Rename(PluginConfiguration configuration, string oldName, string newName,
        IEnumerable<string> extraAliases = null)
    {
        var state = Parse(configuration?.ActorAliasMappings);
        var targetName = (newName ?? string.Empty).Trim();
        var matchedGroups = state.Groups.Where(candidate =>
            Matches(candidate.Name, newName) ||
            (candidate.Aliases ?? new List<string>()).Any(alias => Matches(alias, newName)) ||
            Matches(candidate.Name, oldName) ||
            (candidate.Aliases ?? new List<string>()).Any(alias => Matches(alias, oldName))).ToList();
        var group = matchedGroups.FirstOrDefault();
        if (group == null)
        {
            group = new AliasGroup { Name = targetName };
            state.Groups.Add(group);
        }

        var aliases = new List<string>();
        void AddAlias(string alias)
        {
            if (string.IsNullOrWhiteSpace(alias))
            {
                return;
            }

            var trimmed = alias.Trim();
            if (Matches(trimmed, targetName))
            {
                return;
            }

            if (!aliases.Any(existing => Matches(existing, trimmed)))
            {
                aliases.Add(trimmed);
            }
        }

        foreach (var matched in matchedGroups)
        {
            AddAlias(matched.Name);
            foreach (var alias in matched.Aliases ?? new List<string>())
            {
                AddAlias(alias);
            }

            if (!ReferenceEquals(matched, group))
            {
                state.Groups.Remove(matched);
            }
        }

        AddAlias(oldName);
        if (extraAliases != null)
        {
            foreach (var alias in extraAliases)
            {
                AddAlias(alias);
            }
        }

        group.Name = targetName;
        group.Aliases = aliases;

        if (configuration != null)
        {
            configuration.ActorAliasMappings = Serialize(state);
        }

        return new RenameOutcome { Group = group, State = state };
    }

    public sealed class RenameOutcome
    {
        public AliasGroup Group { get; set; }
        public AliasState State { get; set; }
    }
}
