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
  if Value = 'HOLD' then
  begin
    LogInfo('Flow held by the input control record.');
    StopAction;
    Exit;
  end;
end;
```

### Usage

Use `StopAction` for an expected stop that should reach the enclosing Flow. In the example, a synthetic `HOLD` control value tells the Flow to stop processing. `LogInfo` records the reason and `Exit` ends the event.

### Additional Technical Info

`StopAction` calls [`StopExecution`](StopExecution.md). It sets `Log.IsCancelled` and, in a field or view event, cancels the complete containing map. The enclosing executor observes the signal between steps. Its `IgnoreCancel` setting and existing success status govern subsequent steps and normal finalisation.

[`StopFlow`](StopFlow.md) has the same effect. Use [`CancelExecution`](CancelExecution.md) for map-only cancellation and [`LogError`](../Logging/LogError.md) when the run should fail.

<small>Created 2026-07-15</small>
