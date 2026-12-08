---
title: "DaysInYear"
description: "Returns the number of days in the calendar year containing a TDateTime value."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - year
  - leap-year
  - calendar
  - object-pascal
---

```Delphi
Function DaysInYear(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(1900, 6, 1);
  Value := DaysInYear(EventTime); // 365
end;
```

### Usage

`DaysInYear` returns the number of days in the calendar year containing a TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Date/time whose decoded year is evaluated. Time is ignored. |

**Returns**

`365` for a common year or `366` for a leap year.

**Behaviour**

All valid values within the same calendar year return the same number. No locale or timezone logic is involved.

**Errors**

No ordinary exception for valid dates. Unsupported non-finite values have no validated contract.

### Additional Technical Info

`DaysInYear` decodes the calendar year containing a `TDateTime` and returns `365` or `366` according to Gregorian leap-year rules.

**Edge cases and quirks**

- An unsupported date before Velox year 1 can decode its year as `0`. The downstream arithmetic treats year `0` as divisible by 400 and can return `366` rather than signalling that the date was invalid.
- A valid `TDateTime` at the 1899 epoch follows ordinary Gregorian rules.
- This is a proleptic Gregorian calculation and does not model jurisdiction-specific calendar history.

**Related entries**

- [`DaysInAYear`](DaysInAYear.md) accepts the year explicitly and exposes the year-0/out-of-range quirk directly.
- [`DayOfTheYear`](DayOfTheYear.md) returns the current ordinal.
- [`DaysInMonth`](DaysInMonth.md) returns the containing month length.

### Additional AI Info

When choosing a companion entry for `DaysInYear`, consider [DaysInAYear](DaysInAYear.md) — returns 365 or 366 for a supplied year according to Gregorian leap-year rules.

**Result** `365` for a common year or `366` for a leap year.

<small>Created 2026-07-15</small>
