---
title: csFixups
description: "Marks a component whose streamed references to components outside its form are still awaiting fix-up."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, component-state, fixups, streaming]
---

```Delphi
csFixups = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  State: TComponentState;
begin
  // CsFixups marks a component whose streamed references to components outside its form are still awaiting fix-up.
  State := [];
  Value := csFixups in State;
end;
```

### Usage

`csFixups` marks a component whose streamed references to components outside its form are still awaiting fix-up.

### Additional Technical Info

`csFixups` is member ordinal 7 of the component-state element enumeration and a flag in [`TComponentState`](../../Types/Sets/TComponentState.md). It indicates that the streaming system still has unresolved references to components in another form/design context.

While present, a reference property can be nil or incomplete even though its serialized name was read. Do not treat the component graph as fully connected or start work that depends on those links. The framework resolves fixups; scripts cannot complete them by modifying the flag.

This is a component-streaming state, not a Velox data-repair queue, retry status or general configuration-validation result.

### Additional AI Info

When choosing a companion entry for `csFixups`, consider [TComponentState](../../Types/Sets/TComponentState.md) — tComponentState reports the active loading, streaming, destruction and design-time flags of a component.

<small>Created 2026-07-15</small>
