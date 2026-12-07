---
title: csFreeNotification
description: "Marks that one or more components requested notification when this component is destroyed; it does not convey ownership."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, component-state, free-notification, ownership]
---

```Delphi
csFreeNotification = 8
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  State: TComponentState;
begin
  // Marks that one or more components requested notification when this component is destroyed.
  State := [];
  Value := csFreeNotification in State;
end;
```

### Usage

`csFreeNotification` marks that one or more components requested notification when this component is destroyed; it does not convey ownership.

### Additional Technical Info

`csFreeNotification` is member ordinal 8 of the component-state element enumeration and a flag in [`TComponentState`](../../Types/Sets/TComponentState.md). The framework sets it when other components have registered to receive destruction notification for this component.

The flag does not identify the observers, promise that callbacks are safe, keep the component alive or transfer/free ownership. It also does not mean this component observes someone else. Destruction notifications are framework bookkeeping, not an application event subscription contract.

The property is read-only and can change as components register/remove notifications. Do not use it as a concurrency or lifetime guard.

### Additional AI Info

When choosing a companion entry for `csFreeNotification`, consider [TComponentState](../../Types/Sets/TComponentState.md) — tComponentState reports the active loading, streaming, destruction and design-time flags of a component.

<small>Created 2026-07-15</small>
