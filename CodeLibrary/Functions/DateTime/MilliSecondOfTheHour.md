---
title: "MilliSecondOfTheHour"
description: "Returns the zero-based millisecond index within the encoded hour."
sidebar_position: 85
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - milliseconds
  - component
---

```Delphi
Function MilliSecondOfTheHour(const AValue: TDateTime): LongWord
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 18, 9, 2, 3, 4);
  Value := MilliSecondOfTheHour(InputValue); // 123004
end;
```

### Usage

`MilliSecondOfTheHour` returns the zero-based millisecond index within the encoded hour.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose time-of-hour fields are inspected. |

**Returns**

A `LongWord` in the inclusive range 0 through 3,599,999.

**Behaviour**

- The date component does not affect the result.
- The value resets to zero at the start of the next encoded hour.
- Decoding is sign-aware for valid pre-epoch `TDateTime` values, so the returned field position remains non-negative.
- The routine extracts encoded wall-clock fields; it does not consult or convert a timezone.

**Important usage notes**

- Velox decodes to millisecond resolution. Any finer binary fraction in a manually calculated `TDateTime` is subject to the runtime's timestamp rounding.
- The result is not “milliseconds elapsed since” another instant and does not account for daylight-saving gaps, repeats or leap seconds.
- Invalid or non-finite encoded input can raise during decoding rather than returning a sentinel.
- Use an interval routine when the requirement is a duration; component indices wrap at their documented boundary.

### Additional Technical Info

`MilliSecondOfTheHour` returns the zero-based millisecond index within the encoded hour. It is a position within the encoded hour, not an elapsed-duration measurement between two values.

It decodes the time fields and returns `millisecond + 1,000 * (second + 60 * minute)`.

**Remarks**

This function is suitable for sorting, bucketing or formatting by encoded hour position. Preserve the surrounding date/time fields when the value must identify an instant.

**Related entries**

- [`MilliSecondOf`](MilliSecondOf.md) returns only the 0–999 field within a second.
- [`IncMilliSecond`](IncMilliSecond.md) adjusts an encoded value by a signed millisecond count.

### Additional AI Info

Before mapping `MilliSecondOfTheHour`, establish which period the receiver counts from. Compare [MilliSecondOf](MilliSecondOf.md) with this entry using a timestamp just after a hour boundary and one later in the same period.

<small>Created 2026-07-15</small>
