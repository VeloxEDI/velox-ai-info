---
title: "InvalidDateDayError"
description: "Raises the DateUtils invalid ordinal-date conversion error for supplied year and day-of-year fields."
sidebar_position: 66
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords:
  - velox
  - scripting
  - date
  - validation
  - exception
  - conversion
---

```Delphi
Procedure InvalidDateDayError(const AYear, ADayOfYear: Word)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Follow mandatory script failure handling: a caught failure is not a successful Boolean/message result; log it as an error and stop.
  // Raises the DateUtils invalid ordinal-date conversion error for supplied year and day-of-year fields.
  try
    InvalidDateDayError(2026, 367);
  except
    LogError('Operation failed: ' + ExceptionToString(ExceptionType, ExceptionParam));
    Exit;
  end;
end;
```

### Usage

`InvalidDateDayError` raises the DateUtils invalid ordinal-date conversion error for supplied year and day-of-year fields.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AYear` | `Word`, `const` | Year value included in the formatted error. |
| `ADayOfYear` | `Word`, `const` | One-based ordinal day value included in the formatted error. |

**Behaviour**

- The procedure never returns normally.
- Use [`IsValidDateDay`](IsValidDateDay.md) when the script needs a Boolean range check rather than an exception.

**Important usage notes**

- The routine does not check whether the year or ordinal day is actually invalid. Calling it with valid fields still raises.
- The parameters are `Word` values, so negative numbers cannot be represented by the declared interface.

**Errors**

The intended and unconditional result is an `EConvertError`. The human-readable resource text can vary with the Velox runtime language or version; do not parse that message as a stable machine interface.

**Usage notes**

These DateUtils error helpers are principally useful to library code that has already detected invalid fields and wants the standard conversion error. Ordinary Velox scripts should normally validate first and provide business-specific handling rather than invoke this procedure directly.

### Additional Technical Info

`InvalidDateDayError` deliberately raises the DateUtils conversion exception for an invalid year and one-based day-of-year. It is an error-construction helper, not a validator.

**Side effects**

Control leaves the current statement by exception. There is no external I/O or persistent mutation.

**Related entries**

- [`IsValidDateDay`](IsValidDateDay.md) performs the associated non-raising field check.
- [`InvalidDateTimeError`](InvalidDateTimeError.md) builds the general date/time conversion error and has additional base-value and locale behaviour.

### Additional AI Info

Use distinguishable sample values for `AYear`, `ADayOfYear` when checking `InvalidDateDayError`. They share the `Word` type, so a successful compile alone cannot detect reversed arguments.

Use [`IsValidDateDay`](IsValidDateDay.md) when the script needs a Boolean range check rather than an exception.

<small>Created 2026-07-15</small>
