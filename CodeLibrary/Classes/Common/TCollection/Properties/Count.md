---
title: Count
description: Reports the live number of items currently owned by a TCollection descendant.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcollection, count]
---

```Delphi
property Count: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TCollection;
begin
  // Count reports the live number of items currently owned by a collection.
  if Email = nil then Exit;
  Items := Email.Recipients;
  if Items = nil then Exit;
  Value := Items.Count > 0;
end;
```

### Usage

`Count` reports the live number of items currently owned by a collection.

**Parameters and result**

Read-only `Integer`. An empty collection returns 0.

**Behaviour**

- The value changes immediately as items are added, inserted, removed or destroyed.
- Count says nothing about an item's persistent `ID`, validity of its fields or business meaning.
- A previously read value can become stale after callbacks or other code mutate the collection.
- Use a fresh count when validating a later index.

**Errors and edge cases**

Reading through a nil collection raises an object-reference failure. The property itself has no overflow under normal list limits; allocation/list limits constrain practical size.

### Additional Technical Info

`Count` is a property declared on hidden ancestor `TCollection`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Count` is the current number of item references in the collection's internal list. Valid positional indexes are zero through `Count - 1`.

**Side effects and ownership**

No side effect and no ownership transfer.

**Related entries**

- [`Delete`](../Methods/Delete.md) and [`Insert`](../Methods/Insert.md) use zero-based positions.
- [`FindItemID`](../Methods/FindItemID.md) searches a separate item-ID domain.

### Additional AI Info

Read `TCollection.Count` from the current object. If a script needs to change it, trace the operation that produces the value. The Code Library also has `Count` on `TFields`, `TIdMIMEBoundary`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
