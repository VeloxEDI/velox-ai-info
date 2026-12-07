---
title: erNullVariantError
description: "Retains the Velox Scripting Null-Variant error category, although current runtime source has no explicit automatic producer."
sidebar_position: 33
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, exception, pascalscript, variant, 'null']
---

```Delphi
erNullVariantError = 22
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Test the error recorded by the current script.
  Value := ExceptionType = erNullVariantError;
end;
```

### Usage

`erNullVariantError` retains the Velox scripting Null-Variant error category, although current runtime source has no explicit automatic producer.

#### Formatting and exception state

[`ExceptionToString`](../../Functions/Exceptions/ExceptionToString.md) ignores `Param` and returns `Null variant error`. It remains possible to supply the member explicitly through `RaiseException`, but that does not reproduce a Velox Variant failure.

### Additional Technical Info

`erNullVariantError` is member ordinal 22 of [`TIFException`](../../Types/Enumerations/TIFException.md), the declaration that is kept in exact ordinal alignment with runtime `TPSError`. Its sidebar position 33 is alphabetical navigation metadata and is not its enumeration value.

`erNullVariantError` is ordinal 22 in `TIFException`/`TPSError` and names an invalid operation involving a `Null` Variant. The current Velox script runtime declares and formats it but contains no explicit producer that assigns this category.
A `EVariantError` raised inside a guarded imported/runtime operation normally reaches the generic [`erException`](erException.md) branch unless a more specific Velox Scripting path handles it. Variant operations outside those guards can propagate according to their surrounding host boundary. Therefore this retained member must not be documented as the guaranteed result of every `Null` operation.

#### Behavior, recovery and quirks

- Use [`VarIsNull`](../../Functions/Variant/VarIsNull.md), explicit Null propagation rules and the called API's contract instead of relying on an exception category.
- Absence of an automatic producer is intentional documentation of current source, not proof that the value can never appear from host code or compatibility bytecode.
- Do not persist the ordinal as a durable error protocol.
- Exception transfer is not a database, dataset, filesystem or external-system transaction. Any earlier side effect remains unless the called API or surrounding Flow provides an explicit rollback contract.
- Do not persist the numeric ordinal as an integration contract. Store the member name, formatted message, parameter and relevant procedure/position with the Velox version.

**Related Code Library entries**

- [`TIFException`](../../Types/Enumerations/TIFException.md) - complete member order and shared VM-error contract.
- [`ExceptionType`](../../Functions/Exceptions/ExceptionType.md) - read the category saved for the current executor/handler.
- [`ExceptionParam`](../../Functions/Exceptions/ExceptionParam.md) - read its associated parameter before state changes.
- [`ExceptionProc`](../../Functions/Exceptions/ExceptionProc.md) and [`ExceptionPos`](../../Functions/Exceptions/ExceptionPos.md) - locate the compiled procedure and instruction.
- [`ExceptionToString`](../../Functions/Exceptions/ExceptionToString.md) - exact text/parameter mapping for every category.
- [`RaiseException`](../../Functions/Exceptions/RaiseException.md) and [`RaiseLastException`](../../Functions/Exceptions/RaiseLastException.md) - create a new error or preserve the caught one.
- [`try..except`](../../ScriptingGuide/Statements/tryexcept.md) - handler availability, propagation and rollback boundaries.

### Additional AI Info

For a script that reports `erNullVariantError`, capture the operation and the first error message before another call changes the error context. Use the named category when explaining the failure. Use [LogError](../../Functions/Logging/LogError.md) and exit when generating a new validation branch.

<small>Created 2026-07-15</small>
