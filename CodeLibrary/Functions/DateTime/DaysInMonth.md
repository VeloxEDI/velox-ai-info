---
title: "DaysInMonth"
description: "Returns the number of days in the calendar month containing a TDateTime value."
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - month
  - leap-year
  - calendar
  - object-pascal
---

```Delphi
Function DaysInMonth(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2024, 2, 15);
  Value := DaysInMonth(EventTime); // 29
end;
```

### Usage

`DaysInMonth` returns the number of days in the calendar month containing a TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Date/time whose year and month select the month-length table. Time is ignored. |

**Returns**

`28`, `29`, `30` or `31` for a valid encoded date.

**Behaviour**

February reflects the decoded year's leap status. Every valid date in the same month produces the same result.

### Additional Technical Info

`DaysInMonth` decodes the year and month containing a `TDateTime` value and returns that month's Gregorian length.

**Edge cases and quirks**

- The delegated `DaysInAMonth` performs no month validation. If an unsupported raw value makes `DecodeDate` return month `0`, that zero becomes an invalid table index and can cause a range/access failure depending on RTL build checks.
- A valid `0.0` date decodes as December 1899 and returns `31`; zero is not an error sentinel.
- Timezone conversion is not performed before decoding.

**Related entries**

- [`DaysInAMonth`](DaysInAMonth.md) accepts explicit year and month fields.
- [`DaysInYear`](DaysInYear.md) returns the containing year length.
- [`DayOfTheMonth`](DayOfTheMonth.md) returns the current day number rather than the month maximum.

### Additional AI Info

When choosing a companion entry for `DaysInMonth`, consider [DaysInAMonth](DaysInAMonth.md) — returns the number of days in a specified year and month, including leap-year February.

**Result** `28`, `29`, `30` or `31` for a valid encoded date.

<small>Created 2026-07-15</small>
