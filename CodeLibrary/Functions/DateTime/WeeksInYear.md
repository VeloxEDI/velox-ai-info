---
title: WeeksInYear
description: "Returns the 52- or 53-week ISO count for the calendar year encoded in a date/time value."
sidebar_position: 166
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date-time
  - iso-week
---

```Delphi
Function WeeksInYear( const AValue : TDateTime) : Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2020, 12, 31);
  Value := WeeksInYear(EventTime);
  // Value is 53 because the encoded calendar year is 2020.
end;
```

### Usage

`WeeksInYear` returns the 52- or 53-week ISO count for the calendar year encoded in a date/time value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime` | A valid encoded date/time whose Gregorian year supplies the input to `WeeksInAYear`. |

**Behaviour**

The time component is ignored. Locale and timezone settings are not consulted. The function answers a property of the encoded Gregorian year, not a property of the date's ISO week owner.

**Errors**

Invalid encoded dates or invalid derived years can produce a date conversion error.

### Additional Technical Info

Returns the number of ISO 8601 weeks in the Gregorian calendar year component of `AValue`. The result is 52 or 53.

**Edge cases and quirks**

- Around New Year, `YearOf(AValue)` can differ from the ISO week-year returned by `DecodeDateWeek`. `WeeksInYear` deliberately uses the calendar year. For example, a late-December date in ISO week 1 of the following year still returns the week count for its December calendar year.
- A date's returned `WeekOfTheYear` should therefore not automatically be paired with `WeeksInYear` when constructing an ISO year/week key.
- For an invalid lower-bound encoded date, `YearOf` returns 0 and `WeeksInAYear(0)` then raises while encoding 1 January.

**Related entries**

- [`WeeksInAYear`](WeeksInAYear.md) — accepts the year explicitly.
- [`YearOf`](YearOf.md) — supplies the calendar year used here.
- [`DecodeDateWeek`](DecodeDateWeek.md) — returns the ISO week-year required for an ISO year/week key.

### Additional AI Info

When choosing a companion entry for `WeeksInYear`, consider [WeeksInAYear](WeeksInAYear.md) — returns whether a supplied ISO week-year contains 52 or 53 weeks.

<small>Created 2026-07-15</small>
