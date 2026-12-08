---
title: WithinPastDays
description: "Reports whether two date/time values are no more than a supplied number of complete days apart."
sidebar_position: 168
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
Function WithinPastDays( const ANow, AThen : TDateTime; const ADays : Integer) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDateTime(2026, 4, 1, 0, 0, 0, 0);
  SecondValue := EncodeDateTime(2026, 4, 3, 23, 59, 59, 999);
  Value := WithinPastDays(FirstValue, SecondValue, 2);
  // Value is True: the complete-day distance is 2.
end;
```

### Usage

`WithinPastDays` reports whether two date/time values are no more than a supplied number of complete days apart.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime` | One encoded date/time endpoint; parameter order is immaterial. |
| `AThen` | `TDateTime` | The other encoded date/time endpoint. |
| `ADays` | `Integer` | Inclusive maximum number of complete days. A negative limit cannot match a non-negative distance. |

**Returns**

`True` when `DaysBetween(ANow, AThen) <= ADays`; otherwise `False`.

**Behaviour**

Fractional days are discarded before comparison. Consequently, a distance of 2 days 23:59:59.999 is considered within 2 days, while exactly 3 days is not. The inputs are rounded to encoded millisecond resolution by `DateTimeToTimeStamp`.

**Important usage notes**

- The predicate is symmetric: future and past directions are treated identically.
- It measures fixed 24-hour encoded days, not changes of calendar date and not timezone-aware civil days.
- A negative `ADays` returns `False`, including when both endpoints are equal, because the computed distance is never negative.
- Valid pre-1899 dates are timestamp-normalised and retain chronological ordering.

**Errors**

Velox adds no exception handling.

### Additional Technical Info

Reports whether the absolute distance between `ANow` and `AThen`, measured in complete encoded days, is less than or equal to `ADays`. Despite its name, it does not require either value to be in the past or compare them with the current clock.

**Related entries**

- [`DaysBetween`](DaysBetween.md) — returns the complete-day value compared by this predicate.
- [`WithinPastHours`](WithinPastHours.md) — applies the same rule in complete hours.
- [`DaySpan`](DaySpan.md) — returns a fractional raw day span with different pre-epoch behaviour.

### Additional AI Info

Before using WithinPastDays as an age filter, check two timestamps on opposite sides of the reference time and the exact limit in days. If the rule must reject future timestamps, express that direction explicitly.

<small>Created 2026-07-15</small>
