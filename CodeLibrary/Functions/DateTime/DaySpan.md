---
title: "DaySpan"
description: "Returns the absolute raw numeric difference between two TDateTime values as fractional days."
sidebar_position: 21
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - duration
  - days
  - floating-point
  - object-pascal
---

```Delphi
Function DaySpan(const ANow, AThen: TDateTime): Double
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDate(2026, 7, 18) + EncodeTime(12, 0, 0, 0);
  SecondValue := EncodeDate(2026, 7, 20);
  Value := DaySpan(FirstValue, SecondValue); // 1.5
end;
```

### Usage

`DaySpan` returns the absolute raw numeric difference between two TDateTime values as fractional days.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime`, `const` | First encoded timestamp; it need not be the actual current time. |
| `AThen` | `TDateTime`, `const` | Second encoded timestamp. Argument order does not affect the magnitude. |

**Returns**

The non-negative absolute difference between the two `Double` values. For non-negative dates, multiply by `24` for encoded hours or by `86400` for encoded seconds, subject to floating precision. Do not interpret a result involving timed pre-epoch values as a chronological duration without normalising the values first.

**Behaviour**

The result is symmetric. A separation of 36 hours is `1.5`; values less than one day remain visible as a fraction.

**Errors**

Valid finite values do not raise. The binding has no validation/error handler for non-finite values.

### Additional Technical Info

`DaySpan` returns the absolute raw numeric separation between two `TDateTime` values in days, preserving the fractional part. For ordinary non-negative values it is the fractional counterpart to [`DaysBetween`](DaysBetween.md); its direct subtraction has an important pre-epoch limitation described below.

**Edge cases and quirks**

- The calculation is raw `TDateTime` arithmetic. It does not consult timezones, UTC offsets or daylight-saving transitions.
- Velox represents time before 30 December 1899 as the magnitude of a negative fraction. Raw subtraction therefore misstates elapsed time when timed values fall on different pre-epoch dates, or when a timed pre-epoch value is compared with a non-negative date. This is an implementation quirk of `SpanOfNowAndThen`, which does not convert through `TTimeStamp`. [`DaysBetween`](DaysBetween.md) does use timestamp milliseconds and does not share this particular discontinuity.
- Floating subtraction can contain small binary representation error, especially after multiple prior calculations. Use a tolerance when comparing the result.
- The installed implementation is more direct than the word "approximate" used in some upstream descriptions: it subtracts the two encoded values exactly as `Double`s, but the representation itself is finite precision.
- Sub-millisecond differences can remain in this result even when comparison/decode functions round through a millisecond timestamp.
- NaN or infinity is unsupported; comparison/subtraction behaviour is not normalised by the wrapper.

**Remarks**

Convert local wall-clock values to a common absolute timescale first when the intended duration crosses timezone or daylight-saving changes. Also normalise pre-epoch date/time values to a linear representation before using this function for duration calculations.

**Related entries**

- [`DaysBetween`](DaysBetween.md) returns complete millisecond-based 24-hour units.
- [`CompareDateTime`](CompareDateTime.md) returns ordering instead of magnitude.

### Additional AI Info

When the destination expects a whole-unit count, compare `DaySpan` with [DaysBetween](DaysBetween.md). Use a partial-unit interval to expose the difference.

<small>Created 2026-07-15</small>
