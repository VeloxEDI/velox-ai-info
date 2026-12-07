---
title: "MinuteOf"
description: "Returns the encoded minute-within-hour component from 0 through 59."
sidebar_position: 93
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - minutes
  - component
---

```Delphi
Function MinuteOf(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 18, 9, 42, 30, 0);
  Value := MinuteOf(InputValue); // 42
end;
```

### Usage

`MinuteOf` returns the encoded minute-within-hour component from 0 through 59.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose minute component is required. |

**Returns**

A `Word` in the inclusive range 0 through 59.

**Behaviour**

- Date, hour, second and millisecond fields do not change the returned component.
- The value resets to zero at the next encoded hour.
- Decoding is sign-aware for valid pre-epoch values.
- No timezone conversion or locale setting is involved.

**Important usage notes**

- Smaller fields are discarded, not rounded. For example, `09:42:59.999` still returns 42.
- The result is not a total number of minutes since midnight or since another value.
- Invalid or non-finite encoded input can raise during decoding instead of returning a sentinel.

**Usage notes**

Use `MinuteOfTheDay`, `MinuteOfTheWeek`, `MinuteOfTheMonth` or `MinuteOfTheYear` when a larger calendar-relative index is required.

### Additional Technical Info

`MinuteOf` returns the minute-within-hour component encoded in a `TDateTime`. It extracts a field from one value; it does not calculate elapsed minutes.

**Related entries**

- [`MinuteOfTheHour`](MinuteOfTheHour.md) is an exact alias.
- [`MinuteOfTheDay`](MinuteOfTheDay.md) includes the encoded hour position.

### Additional AI Info

Before mapping `MinuteOf`, establish which period the receiver counts from. Compare [MinuteOfTheYear](MinuteOfTheYear.md) with this entry using a timestamp just after a year boundary and one later in the same period.

<small>Created 2026-07-15</small>
