---
title: BeginUpdate
description: Begins a nestable TStrings update batch that suppresses normal descendant change notifications until balanced.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, beginupdate, notifications, batching]
---

```Delphi
procedure BeginUpdate;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // BeginUpdate begins a nestable TStrings update batch that suppresses normal string list change notifications until balanced.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Items.BeginUpdate;
    try
      Items.Clear;
      Items.Add('One');
      Items.Add('Two');
    finally
      Items.EndUpdate;
    end;
  finally
    Items.Free;
  end;
end;
```

### Usage

`BeginUpdate` begins a nestable TStrings update batch that suppresses normal string list change notifications until balanced.

- Always pair the call with [`EndUpdate`](EndUpdate.md) in `finally`.
- Do not share mutable lists across concurrent scripts/threads without an external synchronisation contract.
- The batch is not atomic: readers see changes and exceptions leave completed mutations in place.

### Additional Technical Info

`BeginUpdate` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It is notification batching, not locking, transaction control or a snapshot.

If the internal update count is zero, the installed base implementation first calls virtual `SetUpdateState(True)` and then increments the count. `TStringList.SetUpdateState(True)` invokes its `OnChanging` path once at the outer transition; ordinary changes made while the count is positive suppress per-change events.

An exception entering update state occurs before the increment.

#### Related members

[`EndUpdate`](EndUpdate.md) decrements the same unchecked counter. Bulk methods such as [`AddStrings`](AddStrings.md), [`Exchange`](Exchange.md) and [`Move`](Move.md) use this pair internally.

### Additional AI Info

Generate `TStrings.BeginUpdate` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
