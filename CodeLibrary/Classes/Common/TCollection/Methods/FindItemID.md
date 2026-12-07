---
title: FindItemID
description: Returns the first TCollectionItem whose persistent integer ID exactly matches a requested value.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcollection, finditemid]
---

```Delphi
function FindItemID(ID: Integer): TCollectionItem;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TCollection;
  ItemID: Integer;
  FoundItem: TCollectionItem;
begin
  // FindItemID returns the first TCollectionItem whose persistent integer ID exactly matches a requested value.
  if Email = nil then Exit;
  Items := Email.Recipients;
  if Items = nil then Exit;
  ItemID := 2;
  FoundItem := Items.FindItemID(ItemID);
  Value := FoundItem <> nil;
end;
```

### Usage

`FindItemID` returns the first TCollectionItem whose persistent integer ID exactly matches a requested value.

**Parameters and result**

`ID` is an exact signed integer item identifier. The result is a collection-owned live reference; nil means no current item matched.

**Behaviour**

- Search order is current collection order and the first match wins.
- IDs are assigned by collection machinery and can contain gaps after deletion; do not substitute an index.
- The method does not create, clone, retain or validate the returned item beyond the equality test.
- Mutating the collection can invalidate the returned reference.

**Errors and edge cases**

A nil collection raises an object-reference failure. A missing ID is normal and returns nil; dereferencing that nil result later is the caller's error.

### Additional Technical Info

`FindItemID` is a method declared on hidden ancestor `TCollection`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`FindItemID` searches the collection for a `TCollectionItem.ID` and returns that live item reference or nil. An item ID is not its zero-based position and need not be contiguous.

**Side effects and ownership**

Read-only for the collection under the reviewed implementation. The result does not transfer ownership.

**Related entries**

- [`Count`](../Properties/Count.md) is the current scan bound.
- [`Delete`](Delete.md) accepts a position, not an item ID.

### Additional AI Info

Resolve `FindItemID` on `TCollection` before selecting the arguments and return type. Use [TCollectionItem](../../../Lists/TCollectionItem.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
