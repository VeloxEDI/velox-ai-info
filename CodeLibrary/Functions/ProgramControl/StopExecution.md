---
title: "StopExecution"
description: "Signals flow cancellation by cancelling every view in the current map and setting the enclosing action log to flsCancelled."
sidebar_position: 11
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
procedure StopExecution;
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  if Value = 'CANCEL' then
  begin
    LogInfo('Cancellation requested by input value');
    StopExecution;
    Exit; // the procedure does not unwind the script
  end;
end;
```

### Usage

Use `StopExecution` for an expected business decision to stop the Flow, such as a control record that asks it to skip the remaining work. Log the reason and call `Exit` to finish the current event. For invalid input that should mark the run failed, call [`LogError`](../Logging/LogError.md) and exit.

### Additional Technical Info

The procedure first calls [`CancelExecution`](CancelExecution.md). In a field or view mapping event that cancels every view and field in the current map. It then sets `Log.IsCancelled` in every supported event context. Control returns to the next script statement. [`StopAction`](StopAction.md) and [`StopFlow`](StopFlow.md) share this implementation.

**What happens after the step returns**

The Flow executor observes the log flag between steps. With `Action.IgnoreCancel` enabled, it can clear business cancellation after a step and continue. If none of its executed steps completed without cancellation, it restores the cancelled flag at the end of the list.

The call leaves the Boolean success status unchanged. A successful non-Test run can still commit database work, update source flags and move imported files during normal finalisation. A worker cancellation requested by an operator follows a separate path. Once observed, it overrides `IgnoreCancel`, rolls back open work and skips remaining file and flag finalisation. Completed external effects can persist in either case.

### Additional AI Info

When choosing a companion entry for `StopExecution`, consider [LogError](../Logging/LogError.md) — marks the Process as failed with a user error; the current script must explicitly exit or propagate failure.

<small>Created 2026-07-15</small>
