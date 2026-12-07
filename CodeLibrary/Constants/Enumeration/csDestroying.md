---
title: csDestroying
description: "Marks a component whose destruction has started or is imminent, warning callers not to initiate new work through it."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, component-state, destroying, lifetime]
---

```Delphi
csDestroying = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  State: TComponentState;
begin
  // CsDestroying marks a component whose destruction has started or is imminent, warning callers not to initiate new work through it.
  State := [];
  Value := not (csDestroying in State);
end;
```

### Usage

`csDestroying` marks a component whose destruction has started or is imminent, warning callers not to initiate new work through it.

### Additional Technical Info

`csDestroying` is member ordinal 3 of the component-state element enumeration and a flag in [`TComponentState`](../../Types/Sets/TComponentState.md). The component framework sets it during destruction and propagates destruction notification through owned components.

Treat it as a warning to avoid starting callbacks, I/O or access through the component. It is not a lifetime guarantee: the object can be freed immediately after a check, and an already freed reference cannot safely be queried. The flag is therefore not a lock, reference count or substitute for producer-defined ownership.

Scripts cannot set the read-only state. Never free a host-owned component merely because this flag appears.

### Additional AI Info

For a worked use of `csDestroying` inside another operation, see the example for [TComponentState](../../Types/Sets/TComponentState.md).

<small>Created 2026-07-15</small>
