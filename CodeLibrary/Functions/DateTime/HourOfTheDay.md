---
title: "HourOfTheDay"
description: "Returns the zero-based hour elapsed within the encoded day as an exact alias of HourOf."
sidebar_position: 52
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - hour
  - alias
---

```Delphi
Function HourOfTheDay(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  EventTime: TDateTime;
begin
  // Use the date or time from the record being processed.
  EventTime := EncodeTime(23, 59, 59, 999);
  Value := HourOfTheDay(EventTime); // 23
end;
```

### Usage

`HourOfTheDay` returns the zero-based hour elapsed within the encoded day as an exact alias of HourOf.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose hour-of-day component is returned. |

**Returns**

A `Word` in `0..23`. Fractions within the current hour are discarded because the result is the hour field, not a fractional duration.

**Important usage notes**

- Despite the “hours since start of day” wording sometimes used for this family, this entry is exactly the 24-hour clock component.
- It does not round: `00:59:59.999` returns `0`.
- It reads no timezone and does not distinguish UTC from local values.
- All valid pre-epoch behaviour is identical to `HourOf`.

**Errors**

Unsupported raw values can fail in `DecodeTime`; no handler is present.

### Additional Technical Info

`HourOfTheDay` returns the complete zero-based hour within a day.

**Related entries**

- [`HourOf`](HourOf.md) is the exact terminal alias target.
- [`HourOfTheMonth`](HourOfTheMonth.md) adds complete prior days in the month.

### Additional AI Info

Use the hour offset within the day when populating this field. The first hour of the day is zero. To distinguish that offset from the clock component, check a timestamp partway through the day.

<small>Created 2026-07-15</small>
