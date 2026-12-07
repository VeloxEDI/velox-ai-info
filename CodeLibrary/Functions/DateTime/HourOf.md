---
title: "HourOf"
description: "Extracts the zero-based hour-of-day component from a TDateTime value."
sidebar_position: 51
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - hour
  - extraction
---

```Delphi
Function HourOf(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeTime(14, 30, 45, 0);
  Value := HourOf(EventTime); // 14
end;
```

### Usage

`HourOf` extracts the zero-based hour-of-day component from a TDateTime value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose hour field is extracted. |

**Returns**

A `Word` in `0..23`. Midnight returns `0`; values from 23:00 through 23:59:59.999 return `23`.

**Important usage notes**

- The function returns a component, not elapsed hours and not a 1-based clock value.
- It performs no timezone conversion; the result is the hour already encoded in `AValue`.
- The decode path handles valid negative pre-epoch `TDateTime` values according to Velox's special sign convention.
- Sub-millisecond fractions do not change the hour except where timestamp rounding crosses an hour boundary.

**Errors**

Unsupported or non-finite raw values can fail during timestamp conversion. No function catches the exception.

### Additional Technical Info

`HourOf` returns the hour field encoded in a `TDateTime`, using 24-hour numbering from `0` through `23`. The calendar date does not affect the result.

**Related entries**

- [`HourOfTheDay`](HourOfTheDay.md) is an exact alias.
- [`HourOfTheWeek`](HourOfTheWeek.md) combines this component with the ISO weekday.

### Additional AI Info

Before mapping `HourOf`, establish which period the receiver counts from. Compare [HourOfTheYear](HourOfTheYear.md) with this entry using a timestamp just after a year boundary and one later in the same period.

<small>Created 2026-07-15</small>
