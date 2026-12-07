---
title: ComponentIndex
description: Reads or reorders a component's zero-based position within its owner's immediate component list.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, componentindex]
---

```Delphi
property ComponentIndex: Integer read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TComponent;
begin
  // ComponentIndex reads or reorders a component's zero-based position within its owner's immediate component list.
  Item := TComponent.Create(nil);
  try
    if Item.Owner <> nil then
      Item.ComponentIndex := 0;
  finally
    Item.Free;
  end;
end;
```

### Usage

`ComponentIndex` reads or reorders a component's zero-based position within its owner's immediate component list.

**Parameters and result**

Read/write `Integer`. The getter can return -1; setter requests are clamped rather than rejected when the component is currently owned.

**Behaviour**

- Reordering shifts other components' indexes.
- Writing any value on an unowned component has no effect.
- The property is positional and unstable across other owner-list mutations.
- Order can affect Velox streaming/enumeration even though it is not a Velox business priority field.

**Errors and edge cases**

A nil receiver fails. For a normally owned component out-of-range writes are clamped; item/owner corruption or concurrent mutation can still surface list errors.

### Additional Technical Info

`ComponentIndex` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`ComponentIndex` is the receiver's position in its owner's component list. Writing it changes enumeration/streaming order; it does not change the owner.

**Side effects and ownership**

A successful write mutates the owner's live list but does not free, adopt or rename a component.

**Related entries**

- [`Owner`](Owner.md) must be non-nil for a meaningful index.
- [`Components`](Components.md) reads the owner list by position.
- [`ComponentCount`](ComponentCount.md) defines its current size.

### Additional AI Info

Bind `ComponentIndex` to the `TComponent` instance used by the surrounding operation. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
