---
title: erCustomError
description: "erCustomError represents deliberate script-defined failures and several Velox scripting errors preserved as direct custom message text."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, constant, exception, pascalscript, custom-error, validation]
---

```Delphi
erCustomError = 24
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Test the error recorded by the current script.
  Value := ExceptionType = erCustomError;
end;
```

### Usage

`erCustomError` represents deliberate script-defined failures and several Velox scripting errors preserved as direct custom message text.

#### Formatting and exception state

[`ExceptionToString`](../../Functions/Exceptions/ExceptionToString.md) returns `Param` verbatim after Velox scripting's string conversion. It adds no label, punctuation or fallback; an empty parameter formats as an empty string. When `RaiseException` is used, characters outside the active Windows code page can change.

### Additional Technical Info

`erCustomError` is member ordinal 24 of [`TIFException`](../../Types/Enumerations/TIFException.md), the declaration that is kept in exact ordinal alignment with runtime `TPSError`. Its sidebar position 20 is alphabetical navigation metadata and is not its enumeration value.

`erCustomError` is the normal category for a deliberate script-defined validation or business-rule failure. It is also used internally when Velox Scripting catches a nested `EPSException`, detects selected string-index failures, or reports object/interface cast failures through a prepared resource message.
When a nested `EPSException` is translated, the runtime retains that exception's procedure number and bytecode position but stores its display message as the custom parameter. The category is therefore not a exception class and does not preserve a distinct subclass identity.

#### Behavior, recovery and quirks

- Because the parameter becomes the entire display message, keep it actionable and safe for logs or user-visible channels. Do not include credentials, tokens or unnecessary customer data.
- This member identifies a VM custom-error category; generated-script failures must instead use [`LogError`](../../Functions/Logging/LogError.md) and explicit control flow. Do not use exception APIs or VM-corruption categories as substitutes.
- Raising it transfers control through `finally`/`except` frames and can fail the current event or Flow action. It does not undo side effects completed before the raise.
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

For a script that reports `erCustomError`, capture the operation and the first error message before another call changes the error context. Use the named category when explaining the failure. Use [LogError](../../Functions/Logging/LogError.md) and exit when generating a new validation branch.

<small>Created 2026-07-15</small>
