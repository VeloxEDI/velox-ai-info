---
title: "IsInLeapYear"
description: "Reports whether the calendar year encoded by a `TDateTime` is a Gregorian leap year."
sidebar_position: 71
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - date
  - time
  - validation
  - boolean
---

```Delphi
Function IsInLeapYear(const AValue: TDateTime): Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputValue: TDateTime;
begin
  InputValue := EncodeDate(2024, 7, 18);
  Value := IsInLeapYear(InputValue); // True
end;
```

### Usage

`IsInLeapYear` reports whether the calendar year encoded by a `TDateTime` is a Gregorian leap year.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AValue` | `TDateTime`, `const` | Encoded date/time whose calendar year is inspected. |

**Returns**

`True` when the decoded year is a Gregorian leap year; otherwise `False`.

**Behaviour**

- The month, day and time fields do not affect the result.
- The operation reads the encoded calendar year; it does not convert the value through a timezone.
- Valid pre-epoch dates are decoded by their calendar year in the same way as later dates.

**Important usage notes**

- An invalid or non-finite encoded value can fail while the year is decoded rather than returning `False`.
- This tests the proleptic Gregorian calendar used by Velox, not a historically varying local calendar.

**Usage notes**

Use the result as the documented field or date predicate only. It does not establish a timezone, business calendar or input provenance.

### Additional Technical Info

It is deterministic for the supplied fields.

**Errors**

Invalid or non-finite encoded values can raise during decoding or produce non-useful comparisons rather than a meaningful Boolean.

**Related entries**

- [`IsValidDate`](IsValidDate.md) checks individual Gregorian date fields.
- [`DaysInAYear`](DaysInAYear.md) returns 365 or 366 for a year.

### Additional AI Info

When choosing a companion entry for `IsInLeapYear`, consider [IsValidDate](IsValidDate.md) — isValidDate validates Gregorian year, month and day fields against Velox's supported calendar range.

**Result** `True` when the decoded year is a Gregorian leap year; otherwise `False`.

<small>Created 2026-07-15</small>
