---
title: "StopStep"
description: "Aliases CancelExecution, cancelling every view and field in the current map without cancelling the enclosing flow."
sidebar_position: 13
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
procedure StopStep;
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  if Value = 'SKIP' then
  begin
    StopStep;
    Exit; // StopStep itself does not leave this script
  end;

  Value := Trim(Value);
end;
```

### Usage

Use `StopStep` in a mapping event when the rest of the **entire map** should be skipped. A call in a single field reaches sibling fields and other views. For a field that merely needs a different value, assign `Value` and return from the event.

### Additional Technical Info

`StopStep` calls [`CancelExecution`](CancelExecution.md). Each view in the map is marked cancelled, its `Reprocess` flag is cleared and its fields are marked cancelled. Outside a field or view mapping event the call has no effect. The Flow keeps its current log status.

Use [`StopExecution`](StopExecution.md) to signal cancellation to the Flow as well. An explicit `Exit` returns from the current script handler in either case.

### Additional AI Info

When choosing a companion entry for `StopStep`, consider [CancelExecution](CancelExecution.md) — cancels every view and field in the current map without marking the enclosing flow log cancelled.

Use [`StopExecution`](StopExecution.md) to signal cancellation to the Flow as well. An explicit `Exit` returns from the current script handler in either case.

<small>Created 2026-07-15</small>
