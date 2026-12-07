---
title: Clear
description: "Clear removes and destroys every item in the collection, starting with the last item."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcollection, clear]
---

```Delphi
procedure Clear;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TCollection;
begin
  // Replace the recipients only when the message needs a fresh recipient list.
  if Email = nil then Exit;
  Items := Email.Recipients;
  if Items = nil then Exit;
  if Items.Count > 0 then
    Items.Clear;
end;
```

### Usage

`Clear` removes and destroys every item in the collection, starting with the last item.

**Parameters and result**

It has no parameters or return value. Calling it on an already-empty collection is a no-op and does not enter an update batch.

**Behaviour**

- Items are selected from the end of the current list, so ordinary removal proceeds last-to-first.
- The collection remains the owner of item lifetime; removed items are destroyed, not returned.
- Collection notifications can occur during the call and can observe a partially cleared collection.

**Errors and edge cases**

A nil collection raises an object-reference failure.

### Additional Technical Info

`Clear` is a method declared on hidden ancestor `TCollection`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Clear` removes all items from the collection by destroying the item objects. It is ownership/destruction, not a detach operation, and any script aliases to removed items become invalid.

**Side effects and ownership**

All item objects can be destroyed, descendant notifications can run and live indexes/count change throughout the operation. External aliases to items are not set to nil.

**Related entries**

- [`Count`](../Properties/Count.md) reports the live number of remaining items.
- [`Delete`](Delete.md) destroys one indexed item; [`BeginUpdate`](BeginUpdate.md) explains notification batching.

### Additional AI Info

Generate `TCollection.Clear` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `Clear` on `TIdMIMEBoundary`, `TIdMessage`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
