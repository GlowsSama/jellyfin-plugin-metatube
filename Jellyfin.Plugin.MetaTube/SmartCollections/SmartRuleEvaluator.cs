using System.Globalization;
using System.Text.RegularExpressions;
using MediaBrowser.Controller.Entities;
using MediaBrowser.Model.Entities;
#if !__EMBY__
using Jellyfin.Data.Enums;
#endif

namespace Jellyfin.Plugin.MetaTube.SmartCollections;

public static class SmartRuleEvaluator
{
    private static readonly HashSet<string> ListFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "genres", "tags", "actors", "directors", "studios"
    };

    private static readonly HashSet<string> NumberFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "year", "rating", "runtime"
    };

    private static readonly HashSet<string> DateFields = new(StringComparer.OrdinalIgnoreCase)
    {
        "releaseDate", "dateCreated"
    };

    public static bool Matches(SmartRuleNode node, BaseItem item, IReadOnlyList<PersonInfo> people)
    {
        if (node == null)
        {
            return true;
        }

        if (node.IsGroup)
        {
            var children = node.Children ?? new List<SmartRuleNode>();
            if (children.Count == 0)
            {
                return true;
            }

            var any = string.Equals(node.Match, "any", StringComparison.OrdinalIgnoreCase);
            return any
                ? children.Any(child => Matches(child, item, people))
                : children.All(child => Matches(child, item, people));
        }

        return MatchesRule(node, item, people);
    }

    private static bool MatchesRule(SmartRuleNode rule, BaseItem item, IReadOnlyList<PersonInfo> people)
    {
        if (item == null || string.IsNullOrWhiteSpace(rule.Field))
        {
            return true;
        }

        var field = rule.Field.Trim();
        var op = (rule.Op ?? string.Empty).Trim();
        var value = rule.Value ?? string.Empty;

        if (ListFields.Contains(field))
        {
            return CompareList(GetListValues(field, item, people), op, value);
        }

        if (NumberFields.Contains(field))
        {
            return CompareNumber(GetNumberValue(field, item), op, value, rule.Value2);
        }

        if (DateFields.Contains(field))
        {
            return CompareDate(GetDateValue(field, item), op, value, rule.Value2);
        }

        return CompareString(GetScalarValue(field, item), op, value);
    }

    private static IReadOnlyList<string> GetListValues(string field, BaseItem item, IReadOnlyList<PersonInfo> people)
    {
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
            case "actors":
                values = GetPeopleNames(people, false);
                break;
            case "directors":
                values = GetPeopleNames(people, true);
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
            case "overview":
                return item.Overview;
            case "path":
                return item.Path;
            case "officialrating":
                return item.OfficialRating;
            default:
                return null;
        }
    }

    private static double? GetNumberValue(string field, BaseItem item)
    {
        switch (field.ToLowerInvariant())
        {
            case "year":
                return item.ProductionYear;
            case "rating":
                return item.CommunityRating;
            case "runtime":
                return item.RunTimeTicks.HasValue
                    ? item.RunTimeTicks.Value / (double)TimeSpan.TicksPerMinute
                    : null;
            default:
                return null;
        }
    }

    private static DateTime? GetDateValue(string field, BaseItem item)
    {
        switch (field.ToLowerInvariant())
        {
            case "releasedate":
            case "datecreated":
#if __EMBY__
                return field.Equals("releaseDate", StringComparison.OrdinalIgnoreCase)
                    ? item.PremiereDate?.UtcDateTime
                    : item.DateCreated.UtcDateTime;
#else
                return field.Equals("releaseDate", StringComparison.OrdinalIgnoreCase)
                    ? item.PremiereDate
                    : item.DateCreated;
#endif
            default:
                return null;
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
