---
title: "DayOfTheYear"
description: "Returns the one-based ordinal day within the calendar year for a TDateTime value."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - day-of-year
  - leap-year
  - calendar
  - object-pascal
---

```Delphi
Function DayOfTheYear(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2024, 12, 31);
  Value := DayOfTheYear(EventTime); // 366
end;
```

### Usage

`DayOfTheYear` returns the one-based ordinal day within the calendar year for a TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Value whose calendar date supplies the year and day. Time is ignored by truncation. |

**Returns**

`1` through `365`, or `366` in a leap year after 28 February.

**Behaviour**

The result follows Gregorian leap-year rules. It is a calendar ordinal, not a count of elapsed 24-hour periods from the exact time at the start of the year.

**Errors**

Valid encoded dates do not raise.

### Additional Technical Info

`DayOfTheYear` returns the one-based ordinal position of a date within its calendar year. January 1 is `1`; the last day is `365` or `366` according to leap-year rules.

**Edge cases and quirks**

- The time of day is removed with `Trunc`, including special negative-date convention.
- Unsupported dates before year 1 can cause the delegated year decode/[`EncodeDate`](EncodeDate.md) path to fail rather than return an ordinal.
- A timezone is not attached or applied. Convert the value first if the day must be determined in a different timezone.

**Related entries**

- [`DecodeDateDay`](DecodeDateDay.md) returns this ordinal together with its year.
- [`DaysInYear`](DaysInYear.md) returns the maximum ordinal for the value's year.
- [`DayOfTheMonth`](DayOfTheMonth.md) returns the day within the month.

### Additional AI Info

Before mapping `DayOfTheYear`, establish which period the receiver counts from. Compare [DayOf](DayOf.md) with this entry using a timestamp just after a year boundary and one later in the same period.

<small>Created 2026-07-15</small>
