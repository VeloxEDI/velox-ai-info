---
title: EndUpdate
description: Ends one TStrings update level and emits the descendant's final update transition when the nesting count reaches zero.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, endupdate, notifications, counter]
---

```Delphi
procedure EndUpdate;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // EndUpdate ends one TStrings update level and emits the string list's final update transition when the nesting count reaches zero.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.BeginUpdate;
    try
      Items.Add('Code=100');
    finally
      Items.EndUpdate;
    end;
  finally
    Items.Free;
  end;
end;
```

### Usage

`EndUpdate` ends one TStrings update level and emits the string list's final update transition when the nesting count reaches zero.

- Never call it speculatively. Pair it structurally in `finally` after a successful begin.
- An exception from the final change event propagates with the count already zero.
- Ending a batch does not commit or validate the mutations made within it.

### Additional Technical Info

`EndUpdate` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It must be called exactly once for each successful [`BeginUpdate`](BeginUpdate.md).

If the result is zero it calls virtual `SetUpdateState(False)`; `TStringList` uses that transition to issue its final changed notification.

Calling `EndUpdate` at zero makes the count `-1`; later `BeginUpdate` sees a nonzero count, skips entry notification and increments back to zero, leaving the list outside the normal state sequence.

#### Related members

[`BeginUpdate`](BeginUpdate.md) starts the nesting level. [`AddStrings`](AddStrings.md), [`Exchange`](Exchange.md) and [`Move`](Move.md) already balance their own internal batches.

### Additional AI Info

Generate `TStrings.EndUpdate` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
