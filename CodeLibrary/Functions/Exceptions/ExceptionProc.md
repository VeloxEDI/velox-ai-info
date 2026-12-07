---
title: "ExceptionProc"
description: "ExceptionProc returns the Velox scripting procedure index associated with the active exception handler frame."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords:
  - velox
  - scripting
  - exceptions
  - diagnostics
  - procedures
---

```Delphi
function ExceptionProc: Cardinal;
```

### Example

**Exception API reference only — not a recommended generated-script failure pattern.** These APIs remain documented accurately. Generated Velox scripts must use [LogError with explicit stop/propagation](https://github.com/VeloxEDI/velox-ai-info/blob/main/instructions/scripts/failure-handling.md).

```Delphi velox-role="api-reference" reason="Demonstrates exception API semantics; not a generated-script recommendation"
procedure ScriptEvent(var Value: Variant);
var
  RuntimeProcedure: Cardinal;
begin
  try
    RaiseException(erCustomError, 'Fictional procedure example');
  except
    RuntimeProcedure := ExceptionProc;
    Value := RuntimeProcedure;  // An internal index, not a procedure name.
  end;
end;
```

### Usage

`ExceptionProc` returns the Velox scripting procedure index associated with the active exception handler frame.

**Returns**

A 32-bit `Cardinal` containing a Velox scripting procedure-table index, or the executor's current invalid-value sentinel when no usable index is available. The value is build- and compilation-specific.

**Behaviour**

- The index is not a procedure name, method address, stable identifier or source coordinate.
- Inside a protected `try` sequence, before an error, the top frame already exists and the function can return its owning procedure index.
- Inside an `except` block, the same frame normally remains at the top of the stack until the block completes or the exception is re-raised.
- Outside a frame, normal execution commonly has the executor's `$FFFFFFFF` invalid index from run initialisation.

**Errors**

No exception is raised merely because the index is invalid or not useful.

**Usage notes**

Use Velox compilation/runtime logs for a translated procedure name and source location. Combine [`ExceptionType`](ExceptionType.md) with [`ExceptionToString`](ExceptionToString.md) for durable human-readable diagnostics.

### Additional Technical Info

`ExceptionProc` returns a low-level index into the current Velox Scripting executor's compiled procedure table. When called in an active handler it identifies the procedure that owns the top handler frame; it does not reliably identify a nested procedure or imported function in which the error originated.

With an active exception frame, the getter finds the frame's `CurrProc` pointer in the executor's `FProcs` table and returns that index.
Without a frame, it returns the executor-level `ExProc` saved when `CMD_Err3` routed the most recent VM error.

Exception transfer rewinds the VM to the selected handler frame's procedure before the handler runs. Consequently, the active-frame branch intentionally describes the handler owner, even when the original error was recorded while a called script procedure or imported operation was executing.

**Edge cases and quirks**

- An error raised in a called procedure can be caught by a handler in its caller. From that handler, `ExceptionProc` can identify the caller that owns the handler rather than the callee where the error occurred.
- Nested `try` regions expose the innermost active frame. Removing or entering a nested frame can therefore change the result without any change to the underlying script procedure.
- Recompiling the script can reorder the procedure table. Persisted or compared indices have no compatibility contract.
- The internal getter is an `Integer`, the public declaration is `Cardinal`, and the runtime operates with range checks disabled. The invalid `-1` bit pattern is therefore observable as `$FFFFFFFF` when interpreted as unsigned.

**Side effects**

None. The function performs a lookup in the current executor's procedure table.

The table is normally small enough for diagnostics, but avoid using this function as routine application logic.

**Related entries**

- [`ExceptionPos`](ExceptionPos.md) exposes the associated handler-position field and is normally a sentinel inside `except`.
- [`ExceptionType`](ExceptionType.md) returns the VM error category.
- [`ExceptionParam`](ExceptionParam.md) returns the saved parameter text.
- [`try..except`](../../ScriptingGuide/Statements/tryexcept.md) describes the handler-frame lifecycle.

### Additional AI Info

When binding `ExceptionProc` to a destination, preserve its `Cardinal` type until the final assignment. Check the destination field’s type before introducing a conversion.

<small>Created 2026-07-15</small>
