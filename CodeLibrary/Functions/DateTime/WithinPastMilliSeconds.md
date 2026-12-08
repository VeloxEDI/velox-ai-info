---
title: WithinPastMilliSeconds
description: "Reports whether two date/time values are within an inclusive millisecond-distance limit."
sidebar_position: 170
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date-time
  - milliseconds
---

```Delphi
Function WithinPastMilliSeconds( const ANow, AThen : TDateTime; const AMilliSeconds : Int64) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDateTime(2026, 4, 1, 9, 0, 0, 0);
  SecondValue := EncodeDateTime(2026, 4, 1, 9, 0, 1, 500);
  Value := WithinPastMilliSeconds(FirstValue, SecondValue, 1500);
  // Value is True because the encoded distance is exactly 1,500 ms.
end;
```

### Usage

`WithinPastMilliSeconds` reports whether two date/time values are within an inclusive millisecond-distance limit.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime` | One encoded date/time endpoint; it need not be the later endpoint. |
| `AThen` | `TDateTime` | The other encoded date/time endpoint. |
| `AMilliSeconds` | `Int64` | Inclusive distance limit in milliseconds. Negative values produce `False`. |

**Returns**

`True` when `MilliSecondsBetween(ANow, AThen) <= AMilliSeconds`; otherwise `False`.

**Behaviour**

`DateTimeToTimeStamp` rounds each binary floating-point input to the nearest encoded millisecond. There is no sub-millisecond result: two values that normalise to the same millisecond have distance 0.

### Additional Technical Info

Reports whether the absolute millisecond-normalised distance between two encoded date/time values is less than or equal to `AMilliSeconds`. It is the finest-grained member of the `WithinPast*` family exposed by Velox.

The predicate compares that value directly with the supplied limit.

**Edge cases and quirks**

- The test is symmetric and does not establish which value is earlier.
- `AMilliSeconds = 0` tests millisecond-normalised equality, not bit-for-bit equality of the original `Double` values.
- Negative limits return `False`, even when the normalised endpoints are equal.
- No timezone or daylight-saving conversion occurs; the inputs are untagged encoded timestamps.

**Related entries**

- [`MilliSecondsBetween`](MilliSecondsBetween.md) — returns the exact normalised distance used here.
- [`WithinPastSeconds`](WithinPastSeconds.md) — floors the same millisecond distance to complete seconds.
- [`SameDateTime`](SameDateTime.md) — tests millisecond-normalised date/time equality directly.

### Additional AI Info

Before using WithinPastMilliSeconds as an age filter, check two timestamps on opposite sides of the reference time and the exact limit in milliseconds. If the rule must reject future timestamps, express that direction explicitly.

<small>Created 2026-07-15</small>
