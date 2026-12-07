---
title: BeginUpdate
description: "BeginUpdate starts a nestable TCollection update batch by incrementing the Velox update-suppression counter."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcollection, beginupdate]
---

```Delphi
procedure BeginUpdate;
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
  Items.BeginUpdate;
  try
    Items.Clear;
    // Add or insert the replacement items here.
  finally
    Items.EndUpdate;
  end;
end;
```

### Usage

`BeginUpdate` starts a nestable TCollection update batch by incrementing the Velox update-suppression counter.

**Parameters and result**

It has no parameters or return value. Calls can be nested; every successful call requires one matching `EndUpdate`.

**Errors and edge cases**

Calling it on nil raises a normal object-reference failure. The counter has no balance or overflow guard; a missing `EndUpdate` can suppress later updates indefinitely.

**Side effects and ownership**

The method starts an update batch. It does not itself add, remove, free or copy an item.

### Additional Technical Info

`BeginUpdate` is a method declared on hidden ancestor `TCollection`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`BeginUpdate` tells a `TCollection` descendant to defer its normal collection-level update callback while a group of mutations is performed. It does not lock the collection, start a database transaction or take a snapshot.

**Related entries**

- [`EndUpdate`](EndUpdate.md) decrements the same counter and can release the deferred update.
- [`Clear`](Clear.md), [`Delete`](Delete.md) and [`Insert`](Insert.md) are destructive/mutating operations commonly batched.

### Additional AI Info

Generate `TCollection.BeginUpdate` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
