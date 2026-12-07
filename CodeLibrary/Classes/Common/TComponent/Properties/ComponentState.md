---
title: ComponentState
description: "ComponentState exposes the current read-only set of low-level Velox component lifecycle and streaming flags."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tcomponent, componentstate]
---

```Delphi
property ComponentState: TComponentState read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TComponent;
begin
  // ComponentState exposes the current read-only set of low-level Velox component lifecycle and streaming flags.
  Item := TComponent.Create(nil);
  try
    Value := csDestroying in Item.ComponentState;
  finally
    Item.Free;
  end;
end;
```

### Usage

`ComponentState` exposes the current read-only set of low-level Velox component lifecycle and streaming flags.

**Parameters and result**

Read-only `TComponentState` set. More than one flag can be present simultaneously.

**Behaviour**

- Flags are transient observations and can change during callbacks.
- `csDestroying` can warn that a component/owned graph is being torn down, but it does not make later access safe.
- Design/loading flags are Velox context, not persisted business state.
- An empty set is valid for an ordinary runtime component.

**Errors and edge cases**

A nil receiver fails. The property itself does not raise for an empty/unknown combination.

### Additional Technical Info

`ComponentState` is a property declared on hidden ancestor `TComponent`. Visible descendant classes inherit it even though `Classes/Common` is intentionally omitted from the Velox and Docusaurus Code Library menus.

`ComponentState` is a set of transient flags such as loading, reading, writing, destroying, designing, updating and fixup states. It describes native component machinery, not Velox flow status.

**Side effects and ownership**

Read-only. Testing a flag does not pause, cancel or change the corresponding lifecycle.

**Related entries**

- [`DestroyComponents`](../Methods/DestroyComponents.md) participates in destruction state.
- [`Owner`](Owner.md) explains the ownership graph affected by lifecycle operations.

### Additional AI Info

Read `TComponent.ComponentState` from the current object. If a script needs to change it, trace the operation that produces the value. Use [TComponentState](../../../../Types/Sets/TComponentState.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
