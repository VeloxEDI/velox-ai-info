---
title: Components
description: Returns a live component reference from an owner's zero-based immediate component list.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, components]
---

```Delphi
property Components[Index: Integer]: TComponent read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Container: TComponent;
  FoundItem: TComponent;
begin
  // Components returns a live component reference from an owner's zero-based immediate component list.
  Container := TComponent.Create(nil);
  try
    FoundItem := nil;
    if Container.ComponentCount > 0 then
      FoundItem := Container.Components[0];
    Value := FoundItem <> nil;
  finally
    Container.Free;
  end;
end;
```

### Usage

`Components` returns a live component reference from an owner's zero-based immediate component list.

**Parameters and result**

`Index` is zero-based from 0 through `ComponentCount - 1`. The result is a live `TComponent` reference.

**Behaviour**

- The list is ownership, not necessarily visual parent/child structure.
- Index order can change through `ComponentIndex` or other Velox ownership operations.
- Destroying/removing a child invalidates returned aliases.
- Check a fresh `ComponentCount` immediately before ordinary indexed iteration.

**Errors and edge cases**

Nil receiver, absent list or invalid index raises; this property does not return nil for an out-of-range request.

### Additional Technical Info

`Components` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`Components` provides positional access to immediately owned components. The returned child remains owner-managed; reading it does not copy or retain the object.

**Side effects and ownership**

Read-only and no ownership transfer. Mutating or freeing the returned component affects the owner graph and requires the concrete API's lifetime rules.

**Related entries**

- [`ComponentCount`](ComponentCount.md) defines the valid range.
- [`ComponentIndex`](ComponentIndex.md) reorders positions.
- [`DestroyComponents`](../Methods/DestroyComponents.md) invalidates every returned child reference.

### Additional AI Info

Read `TComponent.Components` from the current object. If a script needs to change it, trace the operation that produces the value. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
