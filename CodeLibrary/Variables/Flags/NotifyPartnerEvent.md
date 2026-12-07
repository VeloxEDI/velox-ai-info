---
title: "NotifyPartnerEvent"
description: "Action-level reference intended to hold the configured event-type number for partner notification."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - flags
  - event-reference
---

```Delphi
NotifyPartnerEvent: LongInt
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // NotifyPartnerEvent is an action-level reference intended to hold the configured event-type number for partner notification.
  NotifyPartnerEvent := 1003;
  Value := NotifyPartnerEvent;
end;
```

### Usage

`NotifyPartnerEvent` is an action-level reference intended to hold the configured event-type number for partner notification.

Validate identifier existence, active state and scope. Do not infer recipient, delivery or persistence from the integer.

### Additional Technical Info

`NotifyPartnerEvent` is a live mutable scripting flag/reference. Assignment writes directly through the bound pointer; it does not create an isolated local value.

| Property | Detail |
|---|---|
| Reset/default | Action data reset assigns `-1` as the unset sentinel. |

**Executable effect**

No direct automatic core event or notification is proven from assignment. Downstream configured logic must consume it.

**Context and lifecycle**

It is separate from the `NotifyPartner` Boolean and other event references.

The owner controls lifetime. Scripts must not retain an address/reference beyond the current context. Later reset or processing stages can overwrite the value.

**Cautions**

Assignment is in-memory state mutation. It does not authenticate a caller, validate an identifier, persist a row, commit/roll back a transaction or prove an external effect unless the executable-effect section explicitly says otherwise.

**Related entry**

- [`Flags`](../Flags.md) compares bindings, defaults and proven consumers for the complete group.

### Additional AI Info

Trace the script or configured operation that consumes `NotifyPartnerEvent`. The number selects an event. Match that event to its recorded outcome before reporting a notification or send.

<small>Created 2026-07-15</small>
