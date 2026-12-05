---
title: ExecuteFlow
description: Synchronously executes another Velox flow identified by its TGuid and returns its result.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - classes
  - flow
  - sub-action
---

```Delphi
function ExecuteFlow(const aFID: TGuid; const aSubAction: Boolean): Boolean;
```

### Example
```Delphi
procedure ScriptEvent(var Value: Variant);
var
  ChildFID: TGuid;
begin
  ChildFID := GetActionFID('Child Flow');
  if IsEmptyGuid(ChildFID) then
    Value := False
  else
    Value := Action.ExecuteFlow(ChildFID, True);
end;
```

### Usage

`ExecuteFlow` synchronously executes another Velox flow identified by its TGuid and returns its result.

**Usage notes**

Resolve the identifier from governed configuration, check for an empty GUID and deliberately choose the sub-action mode. Avoid user-supplied arbitrary flow identifiers unless the surrounding design validates authorisation and permitted targets.

**Side effects**

The child is a complete flow execution. It can run scripts, query or update databases, read/write/move files, call services, send transports, write logs and commit or roll back according to its own configuration and test-mode rules. A false result does not imply that every prior external side effect was rolled back.

**Errors and quirks**

- The method returns `False` if the child cannot be loaded or does not finish successfully. A caught exception is logged and the failed child is discarded.
- No recursion/cycle guard is present here. A configuration or script that executes itself, directly or indirectly, can recurse until another resource or error stops it.
- A child can change shared named locals even if its result is false.

### Additional Technical Info
`ExecuteFlow` loads another flow by identifier, runs it synchronously and returns that flow's Boolean execution result.

| Parameter | Meaning |
|---|---|
| `aFID` | Persistent identifier of the target action/flow. |
| `aSubAction` | When true, makes the child share the parent/log relationship and folds a false child result into the caller's total status. |

The result is false when the target cannot be obtained, is not loaded, returns failure or raises an exception handled by this method.

**Implementation**

The outer executing Flow owns a private pool of children in the selected configuration environment. The child is reset for each checkout, borrows the caller’s locals, inherits its Test flag and runs synchronously. Sub Action calls also share the parent log context.

Cleanup releases borrowed locals and the temporary parent/log association even when child execution fails. Only a successful child with no nested child failure returns to the private pool. The outer Flow retains its pool across successful reuse and drains it when destroyed.

**Behaviour**

- Execution is synchronous; the call returns only after the child finishes or the method handles an error.
- Both `aSubAction` values receive the caller's locals. The child list refers to the caller-owned variable objects rather than an isolated value snapshot, so child mutations are visible to the caller.
- `aSubAction = True` shares parent/log context and evaluates the caller's total status as its previous value AND the child result.
- `aSubAction = False` does not attach the parent and does not fold the result into total status automatically; the script still receives the result and must decide what to do with it.
- The caller's test flag propagates. Request, response and other execution context are not explicitly copied by this method.

**Performance and concurrency**

Cost is the full child-flow workload plus pool/load/log overhead. The call blocks the current script and can be long-running. Do not use it as a fire-and-forget queue, parallel launcher or transaction boundary. Pooling isolates normal executions, but caller-owned locals intentionally cross the parent/child boundary.

**Related entries**

- [`TvxActionMan`](../../TvxActionMan.md) — owner and lifecycle of this method.
- [`ActionStatus`](../Properties/ActionStatus.md) — current/total failure-latch behaviour.
- [`GetActionFID`](../../../../Functions/Velox/GetActionFID.md) — resolves a flow name to an identifier.
- [`TGUID`](../../../../Types/DataTypes/TGUID.md) — identifier representation.
- [`Locals`](../../../../Variables/Locals/Locals.md) — shared named-local behaviour.

<small>Created 2026-07-15</small>
