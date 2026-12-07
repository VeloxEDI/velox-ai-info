---
title: "MilliSecondOf"
description: "Returns the encoded millisecond-within-second component from 0 through 999."
sidebar_position: 83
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
Function MilliSecondOf(const AValue: TDateTime): Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDateTime(2026, 7, 18, 9, 10, 11, 250);
  Value := MilliSecondOf(InputValue); // 250
end;
```

### Usage

`MilliSecondOf` returns the encoded millisecond-within-second component from 0 through 999.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose time-of-second fields are inspected. |

**Returns**

A `Word` in the inclusive range 0 through 999.

**Behaviour**

- The date component does not affect the result.
- The value resets to zero at the next encoded second.
- Decoding is sign-aware for valid pre-epoch `TDateTime` values, so the returned field position remains non-negative.
- The routine extracts encoded wall-clock fields; it does not consult or convert a timezone.

**Important usage notes**

- Velox decodes to millisecond resolution. Any finer binary fraction in a manually calculated `TDateTime` is subject to the runtime's timestamp rounding.
- The result is not “milliseconds elapsed since” another instant and does not account for daylight-saving gaps, repeats or leap seconds.
- Invalid or non-finite encoded input can raise during decoding rather than returning a sentinel.
- Use an interval routine when the requirement is a duration; component indices wrap at their documented boundary.

### Additional Technical Info

`MilliSecondOf` returns the encoded millisecond-within-second component from 0 through 999. It is a position within the encoded second, not an elapsed-duration measurement between two values.

It decodes the time fields and returns the millisecond component returned by `DecodeTime`.

**Remarks**

This function is suitable for sorting, bucketing or formatting by encoded second position. Preserve the surrounding date/time fields when the value must identify an instant.

**Related entries**

- [`MilliSecondOfTheMinute`](MilliSecondOfTheMinute.md) extends this field to a zero-based index within the encoded minute.
- [`IncMilliSecond`](IncMilliSecond.md) adjusts an encoded value by a signed millisecond count.

### Additional AI Info

Before mapping `MilliSecondOf`, establish which period the receiver counts from. Compare [MilliSecondOfTheYear](MilliSecondOfTheYear.md) with this entry using a timestamp just after a year boundary and one later in the same period.

<small>Created 2026-07-15</small>
