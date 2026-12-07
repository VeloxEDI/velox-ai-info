---
title: EndUpdate
description: Ends one TCollection update-batch level and triggers the deferred collection update when balance reaches zero.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcollection, endupdate]
---

```Delphi
procedure EndUpdate;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TCollection;
begin
  // EndUpdate ends one TCollection update-batch level and triggers the deferred collection update when balance reaches zero.
  if Email = nil then Exit;
  Items := Email.Recipients;
  if Items = nil then Exit;
  Items.BeginUpdate;
  try
    // Perform one or more collection changes.
  finally
    Items.EndUpdate;
  end;
end;
```

### Usage

`EndUpdate` ends one TCollection update-batch level and triggers the deferred collection update when balance reaches zero.

**Parameters and result**

It has no parameters or return value. It must be called once, and only once, for each completed `BeginUpdate`.

**Behaviour**

- Nested batches do not release updates until the outermost matching call reaches zero.
- The deferred update callback runs synchronously before `EndUpdate` returns.
- The counter is decremented before the callback, so a callback exception leaves the counter at zero.
- Always place it in the `finally` block paired with `BeginUpdate`.

**Errors and edge cases**

There is no unmatched-call exception. Calling `EndUpdate` at balance zero makes the counter negative; later `Changed` calls then remain suppressed because the counter is not zero.

### Additional Technical Info

`EndUpdate` is a method declared on hidden ancestor `TCollection`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`EndUpdate` closes one nesting level opened by `BeginUpdate`.

**Side effects and ownership**

Mutates the update counter and can synchronously invoke descendant `Update` behaviour. The method itself does not commit or roll back mutations.

**Related entries**

- [`BeginUpdate`](BeginUpdate.md) opens the required matching level.
- [`Clear`](Clear.md) uses an internally balanced batch around item destruction.

### Additional AI Info

Generate `TCollection.EndUpdate` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
