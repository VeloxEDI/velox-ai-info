---
title: "Duration"
description: "Formats a Velox-specific approximate date/time separation as non-zero year, month, day, time and optional millisecond components."
sidebar_position: 29
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - duration
  - approximation
  - milliseconds
---

```Delphi
Function Duration(aNow, aThen: TDateTime; ShowMsecs: Boolean): String
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  LaterValue, EarlierValue: TDateTime;
begin
  LaterValue := EncodeDateTime(2026, 1, 1, 0, 0, 0, 0);
  EarlierValue := EncodeDateTime(2025, 12, 31, 23, 59, 58, 750);
  Value := Duration(LaterValue, EarlierValue, True); // '1sec 250ms'
end;
```

### Usage

`Duration` formats a Velox-specific approximate date/time separation as non-zero year, month, day, time and optional millisecond components.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aNow` | `TDateTime` | Intended later endpoint of the interval. Velox does not validate that it is later. |
| `aThen` | `TDateTime` | Intended earlier endpoint. Year and month adjustments are applied forward from this value. |
| `ShowMsecs` | `Boolean` | When `True`, appends a non-zero millisecond component. The script declaration requires this argument even though the Velox helper declares a default of `False`. |

**Returns**

A space-separated string containing only non-zero components, using `yr`/`yrs`, `month`/`months`, `day`/`days`, `hr`/`hrs`, `min`/`mins`, `sec`/`secs` and `ms`. A zero interval returns `0secs`. If the only non-zero component is milliseconds and `ShowMsecs` is `False`, the result is also `0secs`.

**Errors**

There is no Velox exception handler.

**Usage notes**

Use `HoursBetween`, `HourSpan` or another single-unit operation when a machine-readable duration is required. Treat this function as display text with a known approximation model, not as a value to parse back into an exact interval.

### Additional Technical Info

`Duration` builds a compact English string from Velox's custom decomposition of two `TDateTime` values. It is intended for `aNow` at or after `aThen`; it is not a general calendar interval type and its year/month components use average-length approximations.

`DaySpan` calculates the absolute raw `TDateTime` difference between that adjusted value and `aNow`.

**Edge cases and quirks**

- The operation is not symmetric. The year/month adjustment is always applied forward to `aThen`. Reversing endpoints can produce a much larger day component; pass the later value first.
- Years and months are approximate elapsed units, not calendar anniversary counts. The two counts are derived independently from the original endpoints, so boundary cases can appear surprising. For example, a 365-day span can be represented as approximately 11 months plus residual days rather than one year.
- Direction is discarded by all of the span helpers. The returned text never says whether `aNow` is before or after `aThen`.
- `DaySpan` subtracts the raw `Double` representation. For timed values on different dates before 30 December 1899, or a timed interval spanning that epoch, negative-date convention makes that raw subtraction chronologically wrong. The formatted residual can therefore be wrong for historical timestamps.
- The values are timezone-neutral. Daylight-saving transitions are not applied; two local wall-clock values are treated only as encoded numbers.
- Components whose value is zero are omitted. There are no commas, and milliseconds are printed immediately after the preceding space as, for example, `250ms`.
- Sub-millisecond values are reduced through `DecodeTime`'s millisecond-resolution timestamp conversion.

**Side effects**

None. The function does not read the system clock, timezone or locale.

**Related entries**

- [`DaySpan`](DaySpan.md) supplies the fractional-day residual used internally.
- [`HoursBetween`](HoursBetween.md) returns complete hours without building display text.

### Additional AI Info

Use distinguishable sample values for `aNow`, `aThen` when checking `Duration`. They share the `TDateTime` type, so a successful compile alone cannot detect reversed arguments.

Use `HoursBetween`, `HourSpan` or another single-unit operation when a machine-readable duration is required. Treat this function as display text with a known approximation model, not as a value to parse back into an exact interval.

<small>Created 2026-07-15</small>
