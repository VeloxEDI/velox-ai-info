---
title: erOutOfMemory
description: "Retains the Velox Scripting out-of-memory category, although current runtime source has no dedicated EOutOfMemory mapping."
sidebar_position: 35
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, exception, pascalscript, memory, compatibility]
---

```Delphi
erOutOfMemory = 19
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Test the error recorded by the current script.
  Value := ExceptionType = erOutOfMemory;
end;
```

### Usage

`erOutOfMemory` retains the Velox scripting out-of-memory category, although current runtime source has no dedicated EOutOfMemory mapping.

#### Formatting and exception state

[`ExceptionToString`](../../Functions/Exceptions/ExceptionToString.md) ignores `Param` and returns `Out Of Memory`.

### Additional Technical Info

`erOutOfMemory` is member ordinal 19 of [`TIFException`](../../Types/Enumerations/TIFException.md), the declaration that is kept in exact ordinal alignment with runtime `TPSError`. Its sidebar position 35 is alphabetical navigation metadata and is not its enumeration value.

`erOutOfMemory` is ordinal 19 in the runtime taxonomy and formats the intended VM out-of-memory condition. Current source contains no explicit `CMD_Err(erOutOfMemory)` producer and no `EOutOfMemory`-specific exception branch.
An allocation failure inside one of the runtime's guarded `Exception` blocks can therefore be classified as [`erException`](erException.md) with the native message/object. An allocation failure outside those guards may propagate directly to the host. Explicitly raising this member does not create memory pressure or a native `EOutOfMemory` object.

#### Behavior, recovery and quirks

- Low-memory recovery is not safely simulated by `RaiseException(erOutOfMemory, ...)`; real allocation failure can also prevent logging, formatting or cleanup allocations.
- Treat an observed genuine allocation failure as an execution/environment incident. Avoid retry loops that allocate more memory.
- The retained category remains valid for compatibility or host-supplied error state, but documentation must preserve the current producer gap.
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

For a script that reports `erOutOfMemory`, capture the operation and the first error message before another call changes the error context. Use the named category when explaining the failure. Use [LogError](../../Functions/Logging/LogError.md) and exit when generating a new validation branch.

<small>Created 2026-07-15</small>
