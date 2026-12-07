---
title: Delete
description: Destroys the TCollection item at a zero-based index and shifts later collection positions.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcollection, delete]
---

```Delphi
procedure Delete(Index: Integer);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TCollection;
begin
  // Delete destroys the TCollection item at a zero-based index and shifts later collection positions.
  if Email = nil then Exit;
  Items := Email.Recipients;
  if Items = nil then Exit;
  if Items.Count > 0 then
    Items.Delete(0);
end;
```

### Usage

`Delete` destroys the TCollection item at a zero-based index and shifts later collection positions.

**Parameters and result**

`Index` is a current zero-based list position from 0 through `Count - 1`. It is not a `TCollectionItem.ID`.

**Behaviour**

- Later items shift toward index zero after deletion.
- The target object is destroyed rather than merely unlinked.
- An item's persistent `ID` and its current `Index` are different concepts; use `FindItemID` for an ID.
- Deletion can invoke collection notifications/destructors before the call returns.

**Errors and edge cases**

An index below zero or at/above `Count` raises the Velox list range exception before a valid target can be freed.

### Additional Technical Info

`Delete` is a method declared on hidden ancestor `TCollection`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Delete` removes and frees exactly one collection item selected by its current zero-based position. It does not return the removed object and must not be followed by use of an alias to that item.

**Side effects and ownership**

Destroys an owned object, mutates the list and can invoke descendant code. All aliases to the deleted item become stale.

**Related entries**

- [`Count`](../Properties/Count.md) defines the valid index range.
- [`FindItemID`](FindItemID.md) searches by item ID rather than position.
- [`Clear`](Clear.md) destroys every item.

### Additional AI Info

Generate `TCollection.Delete` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `Delete` on `TJSONArray`, `TJSONObject`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
