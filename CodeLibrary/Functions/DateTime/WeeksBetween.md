---
title: WeeksBetween
description: "Returns the absolute number of complete seven-day periods between two millisecond-normalised date/time values."
sidebar_position: 164
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date-time
  - elapsed-time
---

```Delphi
Function WeeksBetween( const ANow, AThen : TDateTime) : Integer
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2026, 1, 1);
  Value := WeeksBetween(EventTime, EncodeDate(2026, 1, 20));
  // Value is 2. The remaining five days are discarded.
end;
```

### Usage

`WeeksBetween` returns the absolute number of complete seven-day periods between two millisecond-normalised date/time values.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime` | One encoded date/time endpoint. The name does not require it to be later than `AThen`. |
| `AThen` | `TDateTime` | The other encoded date/time endpoint. |

**Returns**

A non-negative `Integer` containing the number of complete 604,800,000-millisecond periods. Any fractional week is discarded.

**Behaviour**

Parameter order is interchangeable because the difference is made absolute. Timestamp conversion rounds the encoded floating-point value to millisecond resolution before subtraction. A gap one millisecond short of seven days returns 0; exactly seven days returns 1.

### Additional Technical Info

Returns the absolute number of complete seven-day periods between `ANow` and `AThen`. It measures encoded timestamp distance; it does not count crossed ISO week numbers or Monday boundaries.

**Edge cases and quirks**

- This routine is duration-based. Two values in different ISO weeks can still return 0, and a seven-day interval returns 1 regardless of weekday.
- The millisecond timestamp path preserves valid pre-1899 chronology, unlike the raw subtraction used by `WeekSpan`.
- `TDateTime` carries no timezone. Daylight-saving transitions are not consulted; values are compared as encoded wall-clock timestamps.
Velox follows the installed conversion and rounding implementation.

**Related entries**

- [`WeekSpan`](WeekSpan.md) — returns fractional weeks but uses raw `TDateTime` subtraction.
- [`WithinPastWeeks`](WithinPastWeeks.md) — compares this complete-week result with an inclusive limit.
- [`DaysBetween`](DaysBetween.md) — returns the equivalent complete-day distance.

### Additional AI Info

Use this when the destination needs a whole count of weeks. Check the inputs in both orders before using the count to decide which timestamp came first. Use a direct timestamp comparison when the direction matters.

<small>Created 2026-07-15</small>
