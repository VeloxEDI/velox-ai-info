---
title: "StopAction"
description: "Cancels every view in the current map and marks the enclosing flow log cancelled after the script returns."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - program-control
  - cancellation
  - action
---

```Delphi
procedure StopAction;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Cancels every view in the current map and marks the enclosing flow log cancelled after the script returns.
  if Value = 'HOLD' then
  begin
    LogInfo('Flow held by the input control record.');
    StopAction;
    Exit;
  end;
end;
```

### Usage

Use `StopAction` for an expected stop that should reach the enclosing Flow. `LogInfo` records the reason and `Exit` ends the event.

### Additional Technical Info

`StopAction` calls [`StopExecution`](StopExecution.md). It sets `Log.IsCancelled` and, in a field or view event, cancels the complete containing map. The enclosing executor observes the signal between steps. Its `IgnoreCancel` setting and existing success status govern subsequent steps and normal finalisation.

[`StopFlow`](StopFlow.md) has the same effect. Use [`CancelExecution`](CancelExecution.md) for map-only cancellation and [`LogError`](../Logging/LogError.md) when the run should fail.

### Additional AI Info

When choosing a companion entry for `StopAction`, consider [StopExecution](StopExecution.md) — signals flow cancellation by cancelling every view in the current map and setting the enclosing action log to flsCancelled.

<small>Created 2026-07-15</small>
