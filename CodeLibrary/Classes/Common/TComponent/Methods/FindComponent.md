---
title: FindComponent
description: "FindComponent finds an immediately owned component by non-empty case-insensitive Velox component name."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, findcomponent]
---

```Delphi
function FindComponent(AName: string): TComponent;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Container: TComponent;
  ComponentName: string;
  FoundItem: TComponent;
begin
  // FindComponent finds an immediately owned component by non-empty case-insensitive Velox component name.
  Container := TComponent.Create(nil);
  try
    ComponentName := 'Ready';
    FoundItem := Container.FindComponent(ComponentName);
    Value := FoundItem <> nil;
  finally
    Container.Free;
  end;
end;
```

### Usage

`FindComponent` finds an immediately owned component by non-empty case-insensitive Velox component name.

**Parameters and result**

`AName` is the component's `Name`, with no trimming. The result is a live owner-owned `TComponent` or nil.

**Behaviour**

- Comparison is case-insensitive under Velox `CompareText` rules.
- Empty, whitespace-only and unknown names do not receive special normalisation; empty returns nil and whitespace is searched literally.
- Only immediate owned children participate.
- The returned reference remains owned by its existing owner and can become stale on destruction.

**Errors and edge cases**

A nil receiver fails. A miss returns nil, so callers must test before dereferencing. Allocation while building the cache can raise.

### Additional Technical Info

`FindComponent` is a method declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`FindComponent` searches only the receiver's immediate owned-component list. It does not recurse through grandchildren, search Velox modules or interpret a dotted path.

**Side effects and ownership**

Logically read-only, but the first lookup can allocate/build the sorted-name cache. No ownership transfer occurs.

**Related entries**

- [`Name`](../Properties/Name.md) defines the validated lookup key.
- [`Components`](../Properties/Components.md) provides positional immediate-child access.
- [`ComponentCount`](../Properties/ComponentCount.md) reports the search population.

### Additional AI Info

Resolve `FindComponent` on `TComponent` before selecting the arguments and return type. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
