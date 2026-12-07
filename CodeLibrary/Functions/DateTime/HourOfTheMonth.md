---
title: "HourOfTheMonth"
description: "Returns the zero-based encoded hour index within the containing calendar month."
sidebar_position: 53
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - hour
  - month
  - calendar-index
---

```Delphi
Function HourOfTheMonth(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDateTime(2026, 7, 3, 5, 30, 0, 0);
  Value := HourOfTheMonth(EventTime);
  // 2 complete days * 24 + hour 5 = 53
end;
```

### Usage

`HourOfTheMonth` returns the zero-based encoded hour index within the containing calendar month.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose calendar day and hour fields are used. |

**Returns**

`HourOf(AValue) + (DayOfTheMonth(AValue) - 1) * 24`. The range is `0..743` for a 31-day month.

**Important usage notes**

- This is a field-derived calendar index, not a timezone-aware elapsed duration. It still advances by exactly 24 per calendar day across daylight-saving changes.
- Minutes, seconds and milliseconds are discarded. The first day at `00:59:59.999` returns `0`.
- The index restarts at zero on the first of each calendar month.
- The result type `Word` easily contains the maximum value.
- No locale or timezone is read.

**Errors**

Unsupported raw values can fail during date/time decoding. No function catches the exception.

### Additional Technical Info

`HourOfTheMonth` returns a zero-based calendar index formed from the number of complete prior days in the month plus the current hour-of-day field.

The terminal extracts the hour and one-based calendar day, converts preceding days to groups of 24 hours and adds the current hour.

**Related entries**

- [`HourOfTheDay`](HourOfTheDay.md) returns only the current hour field.
- [`HourOfTheYear`](HourOfTheYear.md) uses the same model across the calendar year.

### Additional AI Info

Before mapping `HourOfTheMonth`, establish which period the receiver counts from. Compare [HourOf](HourOf.md) with this entry using a timestamp just after a month boundary and one later in the same period.

<small>Created 2026-07-15</small>
