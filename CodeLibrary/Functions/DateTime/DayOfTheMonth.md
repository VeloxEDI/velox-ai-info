---
title: "DayOfTheMonth"
description: "Returns the ordinal day within the calendar month for a TDateTime value."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - calendar
  - day-of-month
  - object-pascal
---

```Delphi
Function DayOfTheMonth(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2026, 7, 18);
  Value := DayOfTheMonth(EventTime); // 18
end;
```

### Usage

`DayOfTheMonth` returns the ordinal day within the calendar month for a TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Date/time value from which the day number is decoded. |

**Returns**

`1` for the first day of a month through `28`, `29`, `30` or `31` for its last day, according to the supplied date.

**Behaviour**

The time component is ignored. This value is a calendar component, not the count of complete 24-hour periods since the month's first timestamp.

**Errors**

No ordinary exception for valid dates. The function adds no validation or error handling.

### Additional Technical Info

`DayOfTheMonth` returns the one-based day number within the value's calendar month. In Velox's installed runtime it is an exact alias for [`DayOf`](DayOf.md), not a week-based calculation.

Its implementation is `Result := DayOf(AValue)`, which in turn calls `DecodeDate` and returns its day output.

**Edge cases and quirks**

- Because this is an exact wrapper, every `DayOf` boundary applies, including a possible `0` from unsupported dates before year 1.
- The result is not `WeekOfTheMonth` and says nothing about ISO week boundaries.

**Related entries**

- [`DayOf`](DayOf.md) is the exact underlying operation.
- [`DayOfTheYear`](DayOfTheYear.md) counts from 1 January.
- [`DecodeDayOfWeekInMonth`](DecodeDayOfWeekInMonth.md) returns which occurrence of a weekday this date is.

### Additional AI Info

Before mapping `DayOfTheMonth`, establish which period the receiver counts from. Compare [DayOf](DayOf.md) with this entry using a timestamp just after a month boundary and one later in the same period.

<small>Created 2026-07-15</small>
