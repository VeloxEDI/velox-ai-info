---
title: "SameDateTime"
description: "Reports whether two values normalise to the same millisecond date/time timestamp."
sidebar_position: 122
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - comparison
  - milliseconds
---

```Delphi
Function SameDateTime( const A, B : TDateTime) : Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  LeftValue, RightValue: TDateTime;
begin
  LeftValue := EncodeDateTime(2026, 7, 16, 8, 30, 15, 125);
  RightValue := EncodeDateTime(2026, 7, 16, 8, 30, 15, 125);
  Value := SameDateTime(LeftValue, RightValue); // True
end;
```

### Usage

`SameDateTime` reports whether two values normalise to the same millisecond date/time timestamp.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `A` | `TDateTime`, `const` | First date/time value. |
| `B` | `TDateTime`, `const` | Second date/time value. |

**Returns**

`True` when both converted timestamps have the same date integer and the same millisecond-of-day integer; otherwise `False`.

**Behaviour**

- The comparison is symmetric and includes year, month, day, hour, minute, second and millisecond.
- Numerically different floating values can compare equal when they convert to the same millisecond timestamp.
- Values one encoded millisecond apart compare unequal.
- No timezone conversion occurs; the values are compared exactly as encoded.

**Errors**

No exception is expected for valid finite `TDateTime` values.

**Usage notes**

Use this routine for encoded field equality. It does not establish that two separately tagged timezone values represent the same UTC instant because `TDateTime` contains no timezone tag.

### Additional Technical Info

`SameDateTime` compares two values after converting each to integer date/time timestamp representation. Date and time must match at millisecond resolution.

The conversion handles pre-epoch sign representation and maps the floating value to millisecond fields.

**Edge cases and quirks**

- This is millisecond equivalence, not bitwise `Double` equality and not an arbitrary floating tolerance.
- Sub-millisecond differences that map to the same timestamp are intentionally ignored.
- The timestamp conversion makes valid pre-epoch and cross-epoch values comparable by their encoded date/time fields.
- Invalid or non-finite raw values can fail during timestamp conversion rather than returning a defined Boolean.

**Related entries**

- [`SameDate`](SameDate.md) ignores time fields.
- [`SameTime`](SameTime.md) ignores date fields.

### Additional AI Info

Use distinguishable sample values for `A`, `B` when checking `SameDateTime`. They share the `TDateTime` type, so a successful compile alone cannot detect reversed arguments.

**Result** `True` when both converted timestamps have the same date integer and the same millisecond-of-day integer; otherwise `False`.

<small>Created 2026-07-15</small>
