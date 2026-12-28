using System.Globalization;
using System.Text.RegularExpressions;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Controller.Entities.Movies;
using MediaBrowser.Controller.Entities.TV;
using MediaBrowser.Model.Entities;
#if !__EMBY__
using Jellyfin.Data.Enums;
#endif

namespace Jellyfin.Plugin.MetaTube.SmartCollections;

public sealed class SmartRuleContext
{
    public BaseItem Item { get; init; }
    public IReadOnlyList<PersonInfo> People { get; set; }
    public UserItemData UserData { get; set; }
}

public static class SmartRuleEvaluator
{
    private static readonly HashSet<string> ListFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "genres", "tags", "actors", "directors", "studios", "country"
    };

    private static readonly HashSet<string> NumberFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "year", "rating", "criticRating", "userRating", "runtime", "resolutionWidth", "resolutionHeight",
        "bitrate", "season", "episode", "playCount"
    };

    private static readonly HashSet<string> DateFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "releaseDate", "dateCreated", "dateModified", "lastPlayed"
    };

    private static readonly HashSet<string> BoolFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "played", "favorite"
    };

    private static readonly HashSet<string> PeopleFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "actors", "directors"
    };

    private static readonly HashSet<string> UserDataFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "played", "favorite", "playCount", "lastPlayed", "userRating"
    };

    public static bool NeedsPeople(SmartRuleNode node)
    {
        if (node == null)
        {
            return false;
        }

        if (node.IsGroup)
        {
            return (node.Children ?? new List<SmartRuleNode>()).Any(NeedsPeople);
        }

        return PeopleFields.Contains(node.Field ?? string.Empty);
    }

    public static bool NeedsUserData(SmartRuleNode node)
    {
        if (node == null)
        {
            return false;
        }

        if (node.IsGroup)
        {
            return (node.Children ?? new List<SmartRuleNode>()).Any(NeedsUserData);
        }

        return UserDataFields.Contains(node.Field ?? string.Empty);
    }

    public static bool Matches(SmartRuleNode node, SmartRuleContext context)
    {
        if (node == null)
        {
            return false;
        }

        if (node.IsGroup)
        {
            var children = node.Children ?? new List<SmartRuleNode>();
            if (children.Count == 0)
            {
                return false;
            }

            var any = string.Equals(node.Match, "any", StringComparison.OrdinalIgnoreCase);
            if (any)
            {
                var negativeLeaves = children.Where(IsNegativeLeaf).ToList();
                if (negativeLeaves.Count > 0)
                {
                    // any 组里的否定条件按“排除条件”处理：否定条件必须全部满足，正向条件任一满足。
                    if (!negativeLeaves.All(child => Matches(child, context)))
                    {
                        return false;
                    }
                    var positiveLeaves = children.Where(child => !IsNegativeLeaf(child)).ToList();
                    return positiveLeaves.Count == 0 || positiveLeaves.Any(child => Matches(child, context));
                }
                return children.Any(child => Matches(child, context));
            }
            return children.All(child => Matches(child, context));
        }

        return MatchesRule(node, context);
    }

    private static bool IsNegativeLeaf(SmartRuleNode node)
    {
        if (node == null || node.IsGroup)
        {
            return false;
        }
        var op = (node.Op ?? string.Empty).Trim().ToLowerInvariant();
        return op == "notcontains" || op == "notequals" || op == "notregex" || op == "isfalse";
    }

    private static bool MatchesRule(SmartRuleNode rule, SmartRuleContext context)
    {
        var item = context?.Item;
        if (item == null || string.IsNullOrWhiteSpace(rule.Field))
        {
            return false;
        }

        var field = rule.Field.Trim();
        var op = (rule.Op ?? string.Empty).Trim();
        var value = rule.Value ?? string.Empty;

        if (BoolFields.Contains(field))
        {
            return CompareBool(GetBoolValue(field, context), op);
        }

        if (ListFields.Contains(field))
        {
            return CompareList(GetListValues(field, context), op, value);
        }

        if (NumberFields.Contains(field))
        {
            return CompareNumber(GetNumberValue(field, context), op, value, rule.Value2);
        }

        if (DateFields.Contains(field))
        {
            return CompareDate(GetDateValue(field, context), op, value, rule.Value2);
        }

        return CompareString(GetScalarValue(field, item), op, value);
    }

    private static IReadOnlyList<string> GetListValues(string field, SmartRuleContext context)
    {
        var item = context.Item;
        IEnumerable<string> values;
        switch (field.ToLowerInvariant())
        {
            case "genres":
                values = item.Genres ?? Array.Empty<string>();
                break;
            case "tags":
                values = item.Tags ?? Array.Empty<string>();
                break;
            case "studios":
                values = item.Studios ?? Array.Empty<string>();
                break;
            case "country":
                values = item.ProductionLocations ?? Array.Empty<string>();
                break;
            case "actors":
                values = GetPeopleNames(context.People, false);
                break;
            case "directors":
                values = GetPeopleNames(context.People, true);
                break;
            default:
                values = Array.Empty<string>();
                break;
        }

        return values.Where(v => !string.IsNullOrWhiteSpace(v)).ToList();
    }

    private static IEnumerable<string> GetPeopleNames(IReadOnlyList<PersonInfo> people, bool directors)
    {
        if (people == null)
        {
            return Array.Empty<string>();
        }

#if __EMBY__
        return people
            .Where(person => directors
                ? person.Type == PersonType.Director
                : person.Type == PersonType.Actor || person.Type == PersonType.GuestStar)
            .Select(person => person.Name);
#else
        return people
            .Where(person => directors
                ? person.Type == PersonKind.Director
                : person.Type == PersonKind.Actor || person.Type == PersonKind.GuestStar)
            .Select(person => person.Name);
#endif
    }

    private static string GetScalarValue(string field, BaseItem item)
    {
        switch (field.ToLowerInvariant())
        {
            case "name":
                return item.Name;
            case "moviename":
                return item is Movie ? item.Name : null;
            case "overview":
                return item.Overview;
            case "path":
                return item.Path;
            case "officialrating":
                return item.OfficialRating;
            case "customrating":
                return item.CustomRating;
            case "album":
                return item.Album;
            case "mediatype":
                return GetMediaTypeName(item);
            case "series":
                if (item is Episode episode)
                {
                    return episode.SeriesName;
                }

                return item is Series series ? series.Name : null;
            case "episodename":
                return item is Episode ? item.Name : null;
            default:
                return null;
        }
    }

    private static string GetMediaTypeName(BaseItem item)
    {
        if (item is Movie)
        {
            return "Movie";
        }

        if (item is Episode)
        {
            return "Episode";
        }

        if (item is Series)
        {
            return "Series";
        }

        if (string.Equals(item.GetType().Name, "MusicVideo", StringComparison.OrdinalIgnoreCase))
        {
            return "MusicVideo";
        }

        if (item is Video)
        {
            return "Video";
        }

        return item.GetType().Name;
    }

    private static double? GetNumberValue(string field, SmartRuleContext context)
    {
        var item = context.Item;
        switch (field.ToLowerInvariant())
        {
            case "year":
                return item.ProductionYear;
            case "rating":
                return item.CommunityRating;
            case "criticrating":
                return item.CriticRating;
            case "userrating":
                return context.UserData?.Rating is null
                    ? null
                    : Convert.ToDouble(context.UserData.Rating.Value, CultureInfo.InvariantCulture);
            case "runtime":
                return item.RunTimeTicks.HasValue
                    ? item.RunTimeTicks.Value / (double)TimeSpan.TicksPerMinute
                    : null;
            case "resolutionwidth":
                return item.Width > 0 ? item.Width : null;
            case "resolutionheight":
                return item.Height > 0 ? item.Height : null;
            case "bitrate":
#if __EMBY__
                return item.TotalBitrate > 0 ? Math.Round(item.TotalBitrate / 1000.0) : null;
#else
                return item.TotalBitrate.HasValue && item.TotalBitrate.Value > 0
                    ? Math.Round(item.TotalBitrate.Value / 1000.0)
                    : null;
#endif
            case "season":
                return item is Episode && item.ParentIndexNumber.HasValue
                    ? item.ParentIndexNumber.Value
                    : null;
            case "episode":
                return item is Episode && item.IndexNumber.HasValue ? item.IndexNumber.Value : null;
            case "playcount":
                return context.UserData?.PlayCount;
            default:
                return null;
        }
    }

    private static DateTime? GetDateValue(string field, SmartRuleContext context)
    {
        var item = context.Item;
        switch (field.ToLowerInvariant())
        {
            case "releasedate":
#if __EMBY__
                return item.PremiereDate?.UtcDateTime;
#else
                return item.PremiereDate;
#endif
            case "datecreated":
#if __EMBY__
                return item.DateCreated.UtcDateTime;
#else
                return item.DateCreated == default ? null : item.DateCreated;
#endif
            case "datemodified":
#if __EMBY__
                return item.DateModified.UtcDateTime;
#else
                return item.DateModified == default ? null : item.DateModified;
#endif
            case "lastplayed":
#if __EMBY__
                return context.UserData?.LastPlayedDate?.UtcDateTime;
#else
                return context.UserData?.LastPlayedDate;
#endif
            default:
                return null;
        }
    }

    private static bool? GetBoolValue(string field, SmartRuleContext context)
    {
        var data = context.UserData;
        if (data == null)
        {
            return null;
        }

        switch (field.ToLowerInvariant())
        {
            case "played":
                return data.Played;
            case "favorite":
                return data.IsFavorite;
            default:
                return null;
        }
    }

    private static bool CompareBool(bool? itemValue, string op)
    {
        if (op.Equals("isempty", StringComparison.OrdinalIgnoreCase))
        {
            return !itemValue.HasValue;
        }

        if (op.Equals("isnotempty", StringComparison.OrdinalIgnoreCase))
        {
            return itemValue.HasValue;
        }

        if (!itemValue.HasValue)
        {
            return false;
        }

        switch (op.ToLowerInvariant())
        {
            case "istrue":
            case "is":
            case "equals":
                return itemValue.Value;
            case "isfalse":
            case "isnot":
            case "notequals":
                return !itemValue.Value;
            default:
                return false;
        }
    }

    private static bool CompareList(IReadOnlyList<string> values, string op, string value)
    {
        switch (op.ToLowerInvariant())
        {
            case "isempty":
                return values.Count == 0;
            case "isnotempty":
                return values.Count > 0;
            case "contains":
                return values.Any(v => ContainsIgnoreCase(v, value));
            case "notcontains":
                return values.All(v => !ContainsIgnoreCase(v, value));
            case "equals":
                return values.Any(v => EqualsIgnoreCase(v, value));
            case "notequals":
                return values.All(v => !EqualsIgnoreCase(v, value));
            case "startswith":
                return values.Any(v => v.StartsWith(value, StringComparison.OrdinalIgnoreCase));
            case "endswith":
                return values.Any(v => v.EndsWith(value, StringComparison.OrdinalIgnoreCase));
            case "regex":
                return values.Any(v => RegexMatch(v, value));
            case "notregex":
                return values.All(v => !RegexMatch(v, value));
            default:
                return false;
        }
    }

    private static bool CompareString(string itemValue, string op, string value)
    {
        switch (op.ToLowerInvariant())
        {
            case "isempty":
                return string.IsNullOrWhiteSpace(itemValue);
            case "isnotempty":
                return !string.IsNullOrWhiteSpace(itemValue);
            default:
                var text = itemValue ?? string.Empty;
                switch (op.ToLowerInvariant())
                {
                    case "contains":
                        return ContainsIgnoreCase(text, value);
                    case "notcontains":
                        return !ContainsIgnoreCase(text, value);
                    case "equals":
                        return EqualsIgnoreCase(text, value);
                    case "notequals":
                        return !EqualsIgnoreCase(text, value);
                    case "startswith":
                        return text.StartsWith(value ?? string.Empty, StringComparison.OrdinalIgnoreCase);
                    case "endswith":
                        return text.EndsWith(value ?? string.Empty, StringComparison.OrdinalIgnoreCase);
                    case "regex":
                        return RegexMatch(text, value);
                    case "notregex":
                        return !RegexMatch(text, value);
                    default:
                        return false;
                }
        }
    }

    private static bool CompareNumber(double? itemValue, string op, string value, string value2)
    {
        if (op.Equals("isempty", StringComparison.OrdinalIgnoreCase))
        {
            return !itemValue.HasValue;
        }

        if (op.Equals("isnotempty", StringComparison.OrdinalIgnoreCase))
        {
            return itemValue.HasValue;
        }

        if (!itemValue.HasValue || !TryParseNumber(value, out var target))
        {
            return false;
        }

        var current = itemValue.Value;
        switch (op.ToLowerInvariant())
        {
            case "equals":
                return Math.Abs(current - target) < 0.0001;
            case "notequals":
                return Math.Abs(current - target) >= 0.0001;
            case "gt":
                return current > target;
            case "gte":
                return current >= target;
            case "lt":
                return current < target;
            case "lte":
                return current <= target;
            case "between":
                if (!TryParseNumber(value2, out var upper))
                {
                    return false;
                }

                var low = Math.Min(target, upper);
                var high = Math.Max(target, upper);
                return current >= low && current <= high;
            default:
                return false;
        }
    }

    private static bool CompareDate(DateTime? itemValue, string op, string value, string value2)
    {
        if (op.Equals("isempty", StringComparison.OrdinalIgnoreCase))
        {
            return !itemValue.HasValue;
        }

        if (op.Equals("isnotempty", StringComparison.OrdinalIgnoreCase))
        {
            return itemValue.HasValue;
        }

        if (!itemValue.HasValue || !TryParseDate(value, out var target))
        {
            return false;
        }

        var current = itemValue.Value;
        switch (op.ToLowerInvariant())
        {
            case "before":
                return current.Date < target.Date;
            case "after":
                return current.Date > target.Date;
            case "equals":
                return current.Date == target.Date;
            case "notequals":
                return current.Date != target.Date;
            case "between":
                if (!TryParseDate(value2, out var upper))
                {
                    return false;
                }

                var low = target.Date <= upper.Date ? target.Date : upper.Date;
                var high = target.Date <= upper.Date ? upper.Date : target.Date;
                return current.Date >= low && current.Date <= high;
            default:
                return false;
        }
    }

    private static bool TryParseNumber(string value, out double result)
    {
        return double.TryParse(value, NumberStyles.Any, CultureInfo.InvariantCulture, out result) ||
               double.TryParse(value, NumberStyles.Any, CultureInfo.CurrentCulture, out result);
    }

    private static bool TryParseDate(string value, out DateTime result)
    {
        return DateTime.TryParse(value, CultureInfo.InvariantCulture, DateTimeStyles.AllowWhiteSpaces, out result) ||
               DateTime.TryParse(value, CultureInfo.CurrentCulture, DateTimeStyles.AllowWhiteSpaces, out result);
    }

    private static bool ContainsIgnoreCase(string source, string value)
    {
        return source != null &&
               source.IndexOf(value ?? string.Empty, StringComparison.OrdinalIgnoreCase) >= 0;
    }

    private static bool EqualsIgnoreCase(string source, string value)
    {
        return string.Equals(source ?? string.Empty, value ?? string.Empty, StringComparison.OrdinalIgnoreCase);
    }

    private static bool RegexMatch(string source, string pattern)
    {
        if (string.IsNullOrEmpty(pattern))
        {
            return false;
        }

        try
        {
            return Regex.IsMatch(source ?? string.Empty, pattern, RegexOptions.IgnoreCase, TimeSpan.FromMilliseconds(200));
        }
        catch (ArgumentException)
        {
            return false;
        }
        catch (RegexMatchTimeoutException)
        {
            return false;
        }
    }
}
