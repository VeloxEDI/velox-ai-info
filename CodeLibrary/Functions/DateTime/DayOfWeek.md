---
title: "DayOfWeek"
description: "DayOfWeek returns the Velox weekday number for a TDateTime value, with Sunday 1 and Saturday 7."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - weekday
  - sunday-first
  - calendar
  - object-pascal
---

```Delphi
function DayOfWeek(const DateTime: TDateTime): Word;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeDate(2026, 7, 19);
  Value := DayOfWeek(EventTime); // 1: Sunday
end;
```

### Usage

`DayOfWeek` returns the Velox weekday number for a TDateTime value, with Sunday 1 and Saturday 7.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `DateTime` | `TDateTime`, `const` | Date/time whose calendar date is converted to a weekday. |

**Returns**

`1` Sunday, `2` Monday, `3` Tuesday, `4` Wednesday, `5` Thursday, `6` Friday or `7` Saturday.

**Behaviour**

The numbering is fixed by the function and does not follow a locale's configured first day of week. The time component is ignored.

### Additional Technical Info

`DayOfWeek` returns traditional Sunday-first weekday number. Use it only when that convention is required; ISO-related DateUtils functions use a different Monday-first result.

**Edge cases and quirks**

- This function is **not ISO 8601**. [`DayOfTheWeek`](DayOfTheWeek.md) returns Monday `1` through Sunday `7` and should be used with ISO week functions.
- No timezone conversion occurs. The weekday comes from the date already encoded in the value.
- Unsupported raw values outside the timestamp domain have no validated result contract.

**Related entries**

- [`DayOfTheWeek`](DayOfTheWeek.md) supplies Monday-first ISO numbering.
- [`DecodeDate`](DecodeDate.md) returns the calendar fields rather than weekday.

### Additional AI Info

For 7 December 2026, a Monday, this function returns 2. Use [DayOfTheWeek](DayOfTheWeek.md) if the destination expects ISO Monday = 1. Check Sunday as well before using the result to select a scheduled day.

<small>Created 2026-07-15</small>
