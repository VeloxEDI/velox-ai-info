---
title: DestroyComponents
description: Destroys all components currently owned by a TComponent, processing the live owner list from the end.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, destroycomponents]
---

```Delphi
procedure DestroyComponents;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Container: TComponent;
begin
  // Remove the children of a component owned by this script.
  Container := TComponent.Create(nil);
  try
    Container.DestroyComponents;
  finally
    Container.Free;
  end;
end;
```

### Usage

`DestroyComponents` destroys all components currently owned by a TComponent, processing the live owner list from the end.

**Parameters and result**

No parameters or return value. On normal completion `ComponentCount` is zero.

**Behaviour**

- Ordinary processing is last-owned to first-owned.
- Every removed child is destroyed; aliases to children become invalid.
- Child destructors and component notifications run synchronously and can affect other objects.
- Calling again after normal completion is a no-op because no owned list remains.

**Errors and edge cases**

A nil receiver fails.

### Additional Technical Info

`DestroyComponents` is a method declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`DestroyComponents` frees every component owned by the receiver. It is a destructive lifetime operation, not a way to clear a visual container or detach children for reuse.

**Side effects and ownership**

Potentially large destructive mutation with arbitrary descendant destructors/notifications. It does not destroy the receiver itself.

**Related entries**

- [`ComponentCount`](../Properties/ComponentCount.md) reports remaining owned children.
- [`Components`](../Properties/Components.md) returns the live references this method invalidates.
- [`Owner`](../Properties/Owner.md) explains lifetime ownership.

### Additional AI Info

Generate `TComponent.DestroyComponents` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
