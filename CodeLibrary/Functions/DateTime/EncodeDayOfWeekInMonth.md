---
title: "EncodeDayOfWeekInMonth"
description: "Encodes the nth occurrence of a Monday-based weekday within a calendar month as a midnight TDateTime."
sidebar_position: 35
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - weekday
  - occurrence
  - calendar
---

```Delphi
Function EncodeDayOfWeekInMonth(const AYear, AMonth, ANthDayOfWeek,
  ADayOfWeek: Word): TDateTime
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := EncodeDayOfWeekInMonth(2026, 7, 3, 5); // Third Friday: 17 July
end;
```

### Usage

`EncodeDayOfWeekInMonth` encodes the nth occurrence of a Monday-based weekday within a calendar month as a midnight TDateTime.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AYear` | `Word`, `const` | Gregorian year `1..9999`. |
| `AMonth` | `Word`, `const` | Month `1..12`. |
| `ANthDayOfWeek` | `Word`, `const` | Occurrence `1..5`; occurrence 5 is valid only when that weekday occurs five times in the month. |
| `ADayOfWeek` | `Word`, `const` | Monday `1` through Sunday `7`. |

**Errors**

An out-of-range occurrence or weekday is not reliably rejected: it can return a calculated date or fail, depending on the resulting day calculation. Do not use the exception as input validation.

### Additional Technical Info

`EncodeDayOfWeekInMonth` returns the literal nth occurrence of a weekday inside a named calendar month. This differs from ISO month-week ownership: the first occurrence is simply the first matching weekday on or after the first of the month.

The implementation finds the ISO weekday of the month's first day, calculates a day number from `ANthDayOfWeek` and `ADayOfWeek`, and passes that calculated day to `TryEncodeDate`. It does not first call a range validator for the occurrence or weekday.

**Edge cases and quirks**

- A fifth occurrence is not guaranteed. Requesting the fifth Monday in a month with only four Mondays fails rather than returning a date in the next month.
Some out-of-range combinations can still calculate a valid day in the named month and return it instead of raising.
- `ANthDayOfWeek` is not an ISO week-of-month number. Use `EncodeDateMonthWeek` for the ISO four-day ownership model.
- Weekday numbering is Monday `1` through Sunday `7`, not the Sunday-based numbering of `DayOfWeek`.
- The implementation's final date validation is what rejects an occurrence that falls beyond the month.
- The output is a timezone-neutral midnight value.

**Related entries**

- [`DecodeDayOfWeekInMonth`](DecodeDayOfWeekInMonth.md) returns the literal ordinal occurrence and weekday.
- [`EncodeDateMonthWeek`](EncodeDateMonthWeek.md) uses ISO month-week ownership instead.

### Additional AI Info

When invalid input is expected, look at [TryEncodeDayOfWeekInMonth](TryEncodeDayOfWeekInMonth.md) before choosing `EncodeDayOfWeekInMonth`. The Try form lets the caller branch on success.

<small>Created 2026-07-15</small>
