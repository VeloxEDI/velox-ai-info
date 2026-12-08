---
title: "CompareDateTime"
description: "Compares two TDateTime values to timestamp precision and returns -1, 0 or 1."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - comparison
  - precision
  - object-pascal
---

```Delphi
Function CompareDateTime(const A, B: TDateTime): Integer
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDate(2026, 7, 18) + EncodeTime(9, 0, 0, 250);
  SecondValue := EncodeDate(2026, 7, 18) + EncodeTime(9, 0, 0, 500);
  Value := CompareDateTime(FirstValue, SecondValue); // -1
end;
```

### Usage

`CompareDateTime` compares two TDateTime values to timestamp precision and returns -1, 0 or 1.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `A` | `TDateTime`, `const` | First timestamp to compare. |
| `B` | `TDateTime`, `const` | Second timestamp to compare. |

**Returns**

`-1` when `A` is earlier than `B`, `0` when both encode the same date and millisecond time, or `1` when `A` is later.

**Behaviour**

All date and time components matter. The relationship is chronological at the Velox timestamp's millisecond resolution, not a comparison of timezones or instants described by external metadata.

**Errors**

Valid `TDateTime` values do not raise. The function does not validate NaN, infinity or arbitrary out-of-range `Double` values; timestamp conversion of such values is unsupported.

### Additional Technical Info

`CompareDateTime` chronologically orders two complete `TDateTime` values. Equality is based on their decoded date and millisecond timestamp rather than exact equality of the underlying `Double` bits.

The routine first calls `SameDate`.

**Edge cases and quirks**

- Values whose `Double` representations differ below the millisecond can compare equal after timestamp conversion.
- For dates before 30 December 1899, a more negative fractional magnitude represents a later time on the same date. The routine's `SameDate`/`CompareTime` path corrects the raw numeric ordering for that case.
- No timezone is stored or converted. A local clock value and a UTC clock value can only be compared meaningfully if the caller has normalised them first.

**Related entries**

- [`CompareDate`](CompareDate.md) ignores time of day.
- [`CompareTime`](CompareTime.md) ignores the date.

### Additional AI Info

Use distinguishable sample values for `A`, `B` when checking `CompareDateTime`. They share the `TDateTime` type, so a successful compile alone cannot detect reversed arguments.

**Result** `-1` when `A` is earlier than `B`, `0` when both encode the same date and millisecond time, or `1` when `A` is later.

<small>Created 2026-07-15</small>
