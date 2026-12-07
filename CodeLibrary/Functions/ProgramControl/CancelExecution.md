---
title: "CancelExecution"
description: "Cancels every view and field in the current map without marking the enclosing flow log cancelled."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - program-control
  - cancellation
  - mapping
---

```Delphi
procedure CancelExecution;
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  if Value = '' then
  begin
    CancelExecution;
    Exit; // Return from this event after signalling the map.
  end;

  Value := UpperCase(Value);
end;
```

### Usage

Cancel the current map when a business rule makes the rest of its mappings unnecessary. Calling from one field affects every view and field in the containing map. Use `Exit` immediately afterward to skip the remaining statements in this event.

### Additional Technical Info

In a field or view event, Velox finds the containing map and marks each of its views and fields cancelled. Each view also clears `Reprocess`. The loops inspect those flags when control returns to them. Other script contexts leave map state unchanged. The call has no result.

The enclosing Flow keeps its existing log status. Earlier writes, file operations and messages retain their effects. [`StopStep`](StopStep.md) is an alias. Use [`StopExecution`](StopExecution.md) when the enclosing Flow also needs a cancellation signal.

### Additional AI Info

When choosing a companion entry for `CancelExecution`, consider [StopStep](StopStep.md) — aliases CancelExecution, cancelling every view and field in the current map without cancelling the enclosing flow.

<small>Created 2026-07-15</small>
