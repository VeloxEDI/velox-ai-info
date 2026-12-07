---
title: Owner
description: Returns the component that owns and normally controls the lifetime of this TComponent.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, owner]
---

```Delphi
property Owner: TComponent read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TComponent;
begin
  // Owner returns the component that owns and normally controls the lifetime of this TComponent.
  Item := TComponent.Create(nil);
  try
    Value := Item.Owner = nil;
  finally
    Item.Free;
  end;
end;
```

### Usage

`Owner` returns the component that owns and normally controls the lifetime of this TComponent.

**Parameters and result**

Read-only `TComponent` reference or nil. The returned owner remains Velox-provided and is never transferred to the script.

**Behaviour**

- Nil commonly means the caller must arrange cleanup.
- Destroying an owner normally destroys all owned components.
- Manually freeing a child normally removes it from the owner, but scripts must follow the object's documented lifetime contract.
- Never call `Free` on the owner merely because this property exposed it.

**Errors and edge cases**

A nil receiver fails. A nil result is valid and must be checked before dereferencing.

### Additional Technical Info

`Owner` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Owner` identifies the component responsible for including this component in its ownership list and normally freeing it. Ownership is a lifetime relationship, not necessarily a visual parent or Velox hierarchy.

**Side effects and ownership**

Read-only and no reference counting/lifetime extension. The returned pointer can become stale when the owner is destroyed.

**Related entries**

- [`Create`](../Methods/Create.md) establishes owner relationships.
- [`DestroyComponents`](../Methods/DestroyComponents.md) enforces owner-managed cleanup.
- [`Components`](Components.md) exposes an owner's child list.

### Additional AI Info

Read `TComponent.Owner` from the current object. If a script needs to change it, trace the operation that produces the value. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
