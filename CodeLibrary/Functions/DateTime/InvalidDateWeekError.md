---
title: "InvalidDateWeekError"
description: "Raises the DateUtils invalid ISO week-date conversion error for supplied year, week and weekday fields."
sidebar_position: 69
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
Procedure InvalidDateWeekError(const AYear, AWeekOfYear, ADayOfWeek: Word)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Follow mandatory script failure handling: a caught failure is not a successful Boolean/message result; log it as an error and stop.
  // InvalidDateWeekError raises the DateUtils invalid ISO week-date conversion error for supplied year, week and weekday fields.
  try
    InvalidDateWeekError(2026, 54, 1);
  except
    LogError('Operation failed: ' + ExceptionToString(ExceptionType, ExceptionParam));
    Exit;
  end;
end;
```

### Usage

`InvalidDateWeekError` raises the DateUtils invalid ISO week-date conversion error for supplied year, week and weekday fields.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AYear` | `Word`, `const` | ISO week-numbering year value included in the formatted error. |
| `AWeekOfYear` | `Word`, `const` | Week number included in the formatted error. |
| `ADayOfWeek` | `Word`, `const` | Monday-based weekday number included in the formatted error. |

**Behaviour**

- The procedure never returns normally.
- Use [`IsValidDateWeek`](IsValidDateWeek.md) when the script needs a Boolean range check rather than an exception.

**Important usage notes**

- No validation is performed here. The procedure always raises, including when the supplied week-date fields would otherwise be valid.
- The parameters are `Word` values, so negative numbers cannot be represented by the declared interface.

**Errors**

The intended and unconditional result is an `EConvertError`. The human-readable resource text can vary with the Velox runtime language or version; do not parse that message as a stable machine interface.

**Usage notes**

These DateUtils error helpers are principally useful to library code that has already detected invalid fields and wants the standard conversion error. Ordinary Velox scripts should normally validate first and provide business-specific handling rather than invoke this procedure directly.

### Additional Technical Info

`InvalidDateWeekError` deliberately raises the DateUtils conversion exception for an invalid ISO week-numbering year, week and weekday. It is an error-construction helper, not a validator.

**Side effects**

Control leaves the current statement by exception. There is no external I/O or persistent mutation.

**Related entries**

- [`IsValidDateWeek`](IsValidDateWeek.md) performs the associated non-raising field check.
- [`InvalidDateTimeError`](InvalidDateTimeError.md) builds the general date/time conversion error and has additional base-value and locale behaviour.

### Additional AI Info

Use distinguishable sample values for `AYear`, `AWeekOfYear`, `ADayOfWeek` when checking `InvalidDateWeekError`. They share the `Word` type, so a successful compile alone cannot detect reversed arguments.

Use [`IsValidDateWeek`](IsValidDateWeek.md) when the script needs a Boolean range check rather than an exception.

<small>Created 2026-07-15</small>
