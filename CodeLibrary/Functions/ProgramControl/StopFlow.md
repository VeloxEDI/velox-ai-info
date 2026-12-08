---
title: "StopFlow"
description: "Aliases StopAction, cancelling all views in the current map and marking the enclosing flow log cancelled."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - program-control
  - cancellation
  - flow
---

```Delphi
procedure StopFlow;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Aliases StopAction, cancelling all views in the current map and marking the enclosing flow log cancelled.
  if Value = 'STOP' then
  begin
    LogInfo('Flow cancellation requested');
    StopFlow;
    Exit;
  end;
end;
```

### Usage

Use `StopFlow` to signal an expected cancellation from a script. It also cancels the current map when called from a field or view event. Log a reason for the operator, then use `Exit` to return from the handler.

### Additional Technical Info

Velox registers this name to [`StopAction`](StopAction.md), which delegates to [`StopExecution`](StopExecution.md). All three names set the enclosing log’s cancellation flag and preserve its Boolean success status. See `StopExecution` for the effect of `Action.IgnoreCancel`, transaction finalisation and a separate operator cancellation request.

Use [`CancelExecution`](CancelExecution.md) when only the map should stop. If the Flow must report a processing error, use [`LogError`](../Logging/LogError.md) and exit.

### Additional AI Info

When choosing a companion entry for `StopFlow`, consider [StopAction](StopAction.md) — cancels every view in the current map and marks the enclosing flow log cancelled after the script returns.

Use [`CancelExecution`](CancelExecution.md) when only the map should stop. If the Flow must report a processing error, use [`LogError`](../Logging/LogError.md) and exit.

<small>Created 2026-07-15</small>
