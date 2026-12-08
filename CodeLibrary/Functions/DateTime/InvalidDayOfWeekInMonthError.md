---
title: "InvalidDayOfWeekInMonthError"
description: "Raises the DateUtils invalid nth-weekday-in-month conversion error for supplied calendar fields."
sidebar_position: 70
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
Procedure InvalidDayOfWeekInMonthError(const AYear, AMonth, ANthDayOfWeek, ADayOfWeek: Word)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Follow mandatory script failure handling: a caught failure is not a successful Boolean/message result; log it as an error and stop.
  // InvalidDayOfWeekInMonthError raises the DateUtils invalid nth-weekday-in-month conversion error for supplied calendar fields.
  try
    InvalidDayOfWeekInMonthError(2026, 2, 6, 1);
  except
    LogError('Operation failed: ' + ExceptionToString(ExceptionType, ExceptionParam));
    Exit;
  end;
end;
```

### Usage

`InvalidDayOfWeekInMonthError` raises the DateUtils invalid nth-weekday-in-month conversion error for supplied calendar fields.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `AYear` | `Word`, `const` | Calendar year included in the formatted error. |
| `AMonth` | `Word`, `const` | Calendar month included in the formatted error. |
| `ANthDayOfWeek` | `Word`, `const` | Requested occurrence number included in the formatted error. |
| `ADayOfWeek` | `Word`, `const` | Requested weekday number included in the formatted error. |

**Behaviour**

- The procedure never returns normally.
- Use [`IsValidDateMonthWeek`](IsValidDateMonthWeek.md) when the script needs a Boolean range check rather than an exception.

**Important usage notes**

- The routine does not calculate whether an occurrence exists and does not conditionally raise. Its only operation is to construct and raise the error.
- The parameters are `Word` values, so negative numbers cannot be represented by the declared interface.

**Errors**

The intended and unconditional result is an `EConvertError`. The human-readable resource text can vary with the Velox runtime language or version; do not parse that message as a stable machine interface.

**Usage notes**

These DateUtils error helpers are principally useful to library code that has already detected invalid fields and wants the standard conversion error. Ordinary Velox scripts should normally validate first and provide business-specific handling rather than invoke this procedure directly.

### Additional Technical Info

`InvalidDayOfWeekInMonthError` deliberately raises the DateUtils conversion exception for an invalid year, month, nth occurrence and weekday. It is an error-construction helper, not a validator.

**Side effects**

Control leaves the current statement by exception. There is no external I/O or persistent mutation.

**Related entries**

- [`IsValidDateMonthWeek`](IsValidDateMonthWeek.md) performs the associated non-raising field check.
- [`InvalidDateTimeError`](InvalidDateTimeError.md) builds the general date/time conversion error and has additional base-value and locale behaviour.

### Additional AI Info

Use distinguishable sample values for `AYear`, `AMonth`, `ANthDayOfWeek`, `ADayOfWeek` when checking `InvalidDayOfWeekInMonthError`. They share the `Word` type, so a successful compile alone cannot detect reversed arguments.

Use [`IsValidDateMonthWeek`](IsValidDateMonthWeek.md) when the script needs a Boolean range check rather than an exception.

<small>Created 2026-07-15</small>
