---
title: "ExecuteFlow"
description: "Synchronously checks out, loads and executes another flow by GUID with a supplied Test flag."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords:
  - velox
  - scripting
  - program-control
  - flow
  - execution
  - pooling
---

```Delphi
function ExecuteFlow(const aFID: TGuid; const aTest: boolean): boolean;
```

### Example
```Delphi
procedure ScriptEvent(var Value: Variant);
var
  ChildFlowFID: TGuid;
begin
  ChildFlowFID := StringToGUID('{11111111-2222-3333-4444-555555555555}');
  if not ExecuteFlow(ChildFlowFID, Test) then
  begin
    LogError('The referenced Process did not complete successfully.');
    Exit;
  end;
end;
```

### Usage

`ExecuteFlow` synchronously executes another Flow by FID in the caller’s current configuration environment. Its `aTest` argument controls Test Run behaviour. Passing `True` while connected to Production still selects the Flow from Production.

Validate the target FID during configuration review, propagate the current `Test` flag deliberately, log enough caller context to correlate the two independent logs and treat `False` as a flow failure. Avoid circular dependencies and place a business-level idempotency boundary around externally visible work.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aFID` | `TGuid` | FID of the flow/action definition to load or check out from the global pool. Use the configured flow's stable FID, not its display name. |
| `aTest` | `boolean` | Value assigned to the checked-out action's `Test` property before execution. Pass the current `Test` flag when the called flow should follow the caller's test mode. |

**Returns**

Returns `True` when the referenced action manager's `Execute` method returns `True`. Returns `False` when the action cannot be obtained/loaded or its execution reports failure.

An unknown, missing or unloadable FID returns `False` silently at this function level. The routine does not add a specific “linked flow not found” message to the caller's log. The called flow creates and maintains its own execution log, where its detailed result should be investigated.

### Additional Technical Info
`ExecuteFlow` synchronously executes another configured Velox flow identified by its FID. It obtains an independent action manager from the global action pool, sets that action's `Test` property to the supplied flag, calls its normal `Execute` method and returns the resulting Boolean status.

The global scripting function starts a standalone run. It resets the action and clears the REST and Sub Action flags before execution. Use [Action.ExecuteFlow](../../Classes/Modules/TvxActionMan/Methods/ExecuteFlow.md) when the child needs the caller’s locals or Sub Action log context.

**Implementation and lifecycle**

1. Initialise the result to `False`.
2. Ask the global action pool for `aFID`.
3. The pool removes an available action instance from that FID's free list, or creates and loads a new `TvxActionMan` when none is available.
4. Return `False` if no instance could be loaded.
5. Check `ModuleLoaded`, apply the requested Test flag, clear Sub Action and REST modes, reset the action and execute synchronously.
6. Release the thread’s database connections in the cleanup path. Designer can retain a successfully checked-out action when manual action caching is enabled. Reload-on-error, an incomplete run or cleanup failure can require disposal.

Checked-out objects are absent from the free pool while in use, allowing concurrent callers to receive separate instances. A reused action remains a pooled mutable object whose normal reset/execution lifecycle is responsible for clearing run-specific state.

**Independent execution boundary**

The called flow follows its own configured source, actions, logging, retries, transports and finalisation. This wrapper does not establish the caller/child relationship used by Velox's internal sub-action mechanism and does not copy the caller's locals into the called action.

Execution is synchronous: the calling script and its worker remain blocked until the complete called flow returns. The caller's current transaction is not a general transaction enclosing all work done by the called action. Design explicit idempotency and recovery when either flow can succeed after the other fails.

**Test mode limitations**

`aTest=True` is forwarded to the action, so action implementations can use their normal test-mode transaction behaviour. It is not a universal guarantee of “no side effects.” File operations, external processes, network requests, email, remote endpoints and custom actions can have effects that a database rollback cannot reverse. Review every action in the referenced flow before using `ExecuteFlow(..., True)` as a safe test.

**Errors and implementation quirks**

- Missing/load-failed actions return `False` without a wrapper diagnostic.
- A checked-out action that cannot run is freed on the cleanup path.
- Cleanup covers exceptions during execution and connection release. Check the caller’s log and any external effects before considering a retry.
- Recursion is not prevented. A flow can call itself, or flows can form a cycle, consuming stack, worker and pooled action instances until another failure occurs.
- Multiple callers can execute the same FID concurrently; downstream resources must tolerate that concurrency.

<small>Created 2026-07-15</small>
