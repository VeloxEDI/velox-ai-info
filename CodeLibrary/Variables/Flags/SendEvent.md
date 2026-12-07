---
title: "SendEvent"
description: "Action-level reference intended to hold an event-type number selected by script for a send/success event."
sidebar_position: 10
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
SendEvent: LongInt
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // SendEvent is an action-level reference intended to hold an event-type number selected by script for a send/success event.
  SendEvent := 1001;
  Value := SendEvent;
end;
```

### Usage

`SendEvent` is an action-level reference intended to hold an event-type number selected by script for a send/success event.

Validate identifier domain/scope and confirm the downstream creator. A value is not an event row, message, commit or delivery receipt.

### Additional Technical Info

`SendEvent` is a live mutable scripting flag/reference. Assignment writes directly through the bound pointer; it does not create an isolated local value.

| Property | Detail |
|---|---|
| Reset/default | Action data reset assigns `-1` as the unset sentinel. |

**Executable effect**

Current core exposes the storage but no assignment-time event creation. A downstream scriptlet/configuration must consume it.

**Context and lifecycle**

It is independent from `SendIssueEvent` and notification event references.

The owner controls lifetime. Scripts must not retain an address/reference beyond the current context. Later reset or processing stages can overwrite the value.

**Cautions**

Assignment is in-memory state mutation. It does not authenticate a caller, validate an identifier, persist a row, commit/roll back a transaction or prove an external effect unless the executable-effect section explicitly says otherwise.

**Related entry**

- [`Flags`](../Flags.md) compares bindings, defaults and proven consumers for the complete group.

### Additional AI Info

Trace the script or configured operation that consumes `SendEvent`. The number selects an event. Match that event to its recorded outcome before reporting a notification or send.

<small>Created 2026-07-15</small>
