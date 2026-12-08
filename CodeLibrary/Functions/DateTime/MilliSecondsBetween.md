---
title: "MilliSecondsBetween"
description: "MilliSecondsBetween returns the absolute complete-millisecond distance between two values after Velox timestamp normalisation."
sidebar_position: 91
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - milliseconds
  - interval
---

```Delphi
Function MilliSecondsBetween(const ANow, AThen: TDateTime): Int64
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  FirstValue, SecondValue: TDateTime;
begin
  FirstValue := EncodeDateTime(2026, 7, 18, 9, 0, 0, 0);
  SecondValue := EncodeDateTime(2026, 7, 18, 9, 0, 1, 250);
  Value := MilliSecondsBetween(FirstValue, SecondValue); // 1250
end;
```

### Usage

`MilliSecondsBetween` returns the absolute complete-millisecond distance between two values after Velox timestamp normalisation.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `ANow` | `TDateTime`, `const` | First encoded date/time. The name does not require it to be the current or later value. |
| `AThen` | `TDateTime`, `const` | Second encoded date/time. Argument order does not affect the result. |

**Returns**

The non-negative absolute distance in complete milliseconds as an `Int64`. Equal values return zero.

**Behaviour**

- Reversing the arguments produces the same result; direction is discarded.
- Timestamp normalisation makes valid pre-epoch and cross-epoch comparisons chronological rather than relying on raw `Double` subtraction.
- The result has millisecond resolution. It does not preserve a sub-millisecond fraction.
- The calculation does not consult a timezone, daylight-saving rule or leap-second table.

**Important usage notes**

- A manually calculated input with finer-than-millisecond precision is rounded according to Velox's `DateTimeToTimeStamp` conversion before subtraction.
- `ANow` and `AThen` are conventional names only. The function does not check which value is later.
- The result is an absolute interval and cannot be used to determine ordering.
- It measures differences between untagged encoded values. If two values represent different timezone conventions, the caller must normalise them first.

**Usage notes**

Use `MilliSecondsBetween` for whole-millisecond chronology, especially when pre-epoch dates are possible. Use `MilliSecondSpan` only when its raw floating-point span semantics are specifically acceptable.

### Additional Technical Info

`MilliSecondsBetween` returns the absolute chronological distance between two encoded date/time values as a whole number of milliseconds. Both inputs are normalised through timestamp representation before subtraction, which is important for dates before the `TDateTime` epoch.

Each input passes through `DateTimeToTimeStamp`; the timestamp date and time fields are combined into a chronological `Int64` millisecond value, subtracted, and wrapped in `Abs`.

**Errors**

Invalid or non-finite encoded input can raise during timestamp conversion.

**Related entries**

- [`MilliSecondSpan`](MilliSecondSpan.md) returns a fractional result but uses raw `TDateTime` subtraction.
- [`MinutesBetween`](MinutesBetween.md) truncates the same timestamp-normalised distance to complete minutes.

### Additional AI Info

Use this when the destination needs a whole count of milliseconds. Check the inputs in both orders before using the count to decide which timestamp came first. Use a direct timestamp comparison when the direction matters.

<small>Created 2026-07-15</small>
