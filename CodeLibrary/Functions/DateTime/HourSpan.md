---
title: "HourSpan"
description: "HourSpan returns the absolute fractional-hour span from Velox's raw numeric TDateTime difference."
sidebar_position: 57
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - hours
  - span
  - pre-epoch
---

```Delphi
Function HourSpan(const ANow, AThen: TDateTime): Double
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDateTime(2026, 7, 18, 9, 0, 0, 0);
  SecondValue := EncodeDateTime(2026, 7, 18, 11, 30, 0, 0);
  Value := HourSpan(FirstValue, SecondValue); // 2.5
end;
```

### Usage

`HourSpan` returns the absolute fractional-hour span from Velox's raw numeric TDateTime difference.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime`, `const` | First encoded value. Argument order does not affect the intended result. |
| `AThen` | `TDateTime`, `const` | Second encoded value. |

**Returns**

`24 * absolute raw numeric difference`, as a `Double`. A 90-minute raw span returns approximately `1.5`.

**Usage notes**

For modern, timezone-neutral values this is the convenient fractional counterpart to `HoursBetween`. Do not use it as a historical chronological duration without first normalising the inputs.

### Additional Technical Info

`HourSpan` returns an absolute hour difference including the fractional part. Its terminal uses raw `TDateTime` subtraction rather than the chronological millisecond conversion used by `HoursBetween`.

**Edge cases and quirks**

- Direction is discarded; the result is non-negative for ordinary finite values.
- Timed values on different dates before 30 December 1899, or timed values spanning that epoch, expose a Velox representation defect in this algorithm. Before the epoch the fractional time is stored as the magnitude of a negative fraction, so raw subtraction is not chronological. Use `HoursBetween` or an explicit timestamp conversion for historical values.
- The value is not rounded to a convenient decimal and can contain normal binary floating-point approximation.
- The operation is timezone/DST-naive. It measures encoded numeric distance, not necessarily elapsed UTC hours between local wall-clock values.
- Unlike `HoursBetween`, partial hours are retained rather than truncated and millisecond timestamp quantisation is not deliberately applied by the span itself.

**Related entries**

- [`HoursBetween`](HoursBetween.md) returns complete hours using chronological millisecond timestamps.
- [`DaySpan`](DaySpan.md) is the raw day-span terminal multiplied by 24 here.

### Additional AI Info

When the destination expects a whole-unit count, compare `HourSpan` with [HoursBetween](HoursBetween.md). Use a partial-unit interval to expose the difference.

<small>Created 2026-07-15</small>
