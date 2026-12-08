---
title: "ExceptionPos"
description: "ExceptionPos returns the active exception handler's low-level position value."
sidebar_position: 2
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
  - bytecode
---

```Delphi
function ExceptionPos: Cardinal;
```

### Example

**Exception API reference only — not a recommended generated-script failure pattern.** These APIs remain documented accurately. Generated Velox scripts must use [LogError with explicit stop/propagation](https://github.com/VeloxEDI/velox-ai-info/blob/main/instructions/scripts/failure-handling.md).

```Delphi velox-role="api-reference" reason="Demonstrates exception API semantics; not a generated-script recommendation"
procedure ScriptEvent(var Value: Variant);
var
  RuntimePosition: Cardinal;
begin
  try
    RaiseException(erCustomError, 'Fictional position example');
  except
    RuntimePosition := ExceptionPos;
    Value := RuntimePosition;  // Treat as an opaque VM diagnostic.
  end;
end;
```

### Usage

`ExceptionPos` returns the active exception handler's low-level position value. Inside a handler this is normally an opaque sentinel, not a source line.

**Returns**

A 32-bit `Cardinal` containing the current handler-frame `ExceptOffset` when an exception frame exists, or the executor-level saved exception position when no frame exists.

**Behaviour**

- Inside the `except` block shown in the example, the result is normally the entered-handler sentinel.
- Inside a protected `try` sequence before a failure, it is the handler's future bytecode offset rather than a failure position.
- Outside an exception frame, normal execution commonly exposes the executor's initial `InvalidVal` sentinel; after an unhandled failure the script normally cannot continue merely to read it.
- The function does not return a filename, row or column. Use the error details reported by Velox when source location is required.

**Errors**

There is no invalid-state error and no stable sentinel intended for application logic. If no useful position exists, the function returns an opaque execution value.

**Usage notes**

Use the Velox compilation or runtime log when you need an actionable source location. Log `ExceptionType` and the formatted exception text for script-level diagnostics; treat `ExceptionPos` as an diagnostic value only.

### Additional Technical Info

`ExceptionPos` exposes the current Velox Scripting executor's low-level position field. Despite its name, the value returned from inside an active `except` handler is normally an internal handler-state sentinel, not the bytecode position at which the failure occurred and not a source line or column.

With an active exception frame, `LastExPos` returns that frame's `ExceptOffset`.
On transfer into the frame's `except` block, the runtime first sets `ExceptOffset` to `InvalidVal - 1` to mark the handler as entered.
Without a frame, `LastExPos` returns the executor's `ExPos`, which is set to the VM instruction position when an error is first routed through `CMD_Err3`.

The included Velox Scripting runtime disables Velox range and overflow checking. Its internal `InvalidVal` is `Cardinal(-1)` (`$FFFFFFFF`), so the entered-handler marker has the 32-bit pattern `$FFFFFFFE` (4294967294 when viewed as `Cardinal`).

**Edge cases and quirks**

- `ExceptionPos` is therefore not suitable for branching, stable telemetry, source navigation or comparing builds. Bytecode offsets can change whenever a script is recompiled.
- [`RaiseLastException`](RaiseLastException.md) passes the active frame's entered-handler sentinel back into the propagation path, so re-raising does not restore an original failure offset.
- Nested handlers expose only the top frame. An inner `try` frame can hide outer handler state while it exists.
- The declaration returns `Cardinal`, while the internal getter is an `Integer`. The unchecked runtime preserves the 32-bit sentinel bit pattern across that boundary.

**Side effects**

None. It reads the current executor or top handler frame.

The value is tied to one executor's current control-flow state; it provides no synchronisation and must not be used to coordinate concurrent Flow work.

**Related entries**

- [`ExceptionProc`](ExceptionProc.md) exposes the corresponding low-level procedure index and has similar limitations.
- [`ExceptionType`](ExceptionType.md) identifies the VM error category.
- [`ExceptionToString`](ExceptionToString.md) produces the user-facing VM error text.
- [`try..except`](../../ScriptingGuide/Statements/tryexcept.md) explains how the active handler frame is created and consumed.

### Additional AI Info

When binding `ExceptionPos` to a destination, preserve its `Cardinal` type until the final assignment. Check the destination field’s type before introducing a conversion.

Use the Velox compilation or runtime log when you need an actionable source location. Log `ExceptionType` and the formatted exception text for script-level diagnostics; treat `ExceptionPos` as an diagnostic value only.

<small>Created 2026-07-15</small>
