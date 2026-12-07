---
title: ComponentCount
description: Reports the number of components immediately owned by a TComponent.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, componentcount]
---

```Delphi
property ComponentCount: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Container: TComponent;
begin
  // ComponentCount reports the number of components immediately owned by a TComponent.
  Container := TComponent.Create(nil);
  try
    Value := Container.ComponentCount > 0;
  finally
    Container.Free;
  end;
end;
```

### Usage

`ComponentCount` reports the number of components immediately owned by a TComponent.

**Parameters and result**

Read-only `Integer`. Valid `Components` indexes are 0 through `ComponentCount - 1`.

**Behaviour**

- Ownership changes update the value immediately.
- The value can change during notifications or child destruction.
- Zero is normal and does not imply the component itself has no owner.
- A saved count is not a lifetime guarantee for later indexed access.

**Errors and edge cases**

A nil receiver fails. The property itself has no not-found error.

### Additional Technical Info

`ComponentCount` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`ComponentCount` is the size of the receiver's immediate ownership list. It does not count grandchildren, visual children that have another owner, or arbitrary Velox configuration objects.

**Related entries**

- [`Components`](Components.md) indexes the same immediate owner list.
- [`DestroyComponents`](../Methods/DestroyComponents.md) reduces the count by destroying children.

### Additional AI Info

Read `TComponent.ComponentCount` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
