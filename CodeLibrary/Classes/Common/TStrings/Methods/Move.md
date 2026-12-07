---
title: Move
description: Relocates one string/object pair by detaching it, deleting the old entry and inserting at a new index.
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, move, reorder, partial-mutation]
---

```Delphi
procedure Move(CurIndex, NewIndex: Integer);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Move relocates one string/object pair by detaching it, deleting the old entry and inserting at a new index.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    if (not Items.Sorted) and (Items.Count > 1) then
      Items.Move(0, Items.Count - 1);
  finally
    Items.Free;
  end;
end;
```

### Usage

`Move` relocates one string/object pair by detaching it, deleting the old entry and inserting at a new index.

- Never call on a sorted `TStringList`; sorting already determines position.
- Validate both indexes against the pre-move count and consider how deletion changes allowable insertion positions.
- Do not treat the call as transactional; preserve recovery data before high-risk moves.

### Additional Technical Info

`Move` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The installed base algorithm is multi-step and is not rollback-safe.

When indexes differ, the method batches updates, reads the pair, writes nil into the old object slot, deletes the old entry, then calls [`InsertObject`](InsertObject.md) at `NewIndex`. Detaching the object before deletion prevents an owning descendant from freeing it during the move.

This order creates a significant quirk for `TStringList`: if `Sorted=True`, deletion succeeds but `InsertObject` then raises `EStringListError`, so the entry has already been removed and its object detached.

#### Related members

[`Exchange`](Exchange.md) swaps two existing pairs without delete/insert in `TStringList`. [`Delete`](Delete.md) and [`InsertObject`](InsertObject.md) are the destructive steps.

### Additional AI Info

Generate `TStrings.Move` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
