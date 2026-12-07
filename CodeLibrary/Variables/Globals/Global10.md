---
title: "Global10"
description: "Provides action-scoped scratch Variant slot 10, shared by scripts using the current action and reset between action-data cycles."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - globals
  - variant
---

```Delphi
Global10: Variant
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Global10 provides action-scoped scratch Variant slot 10, shared by scripts using the current action and reset between action-data cycles.
  Global10 := 'Example shared value';
  Value := Global10;
end;
```

### Usage

`Global10` provides action-scoped scratch Variant slot 10, shared by scripts using the current action and reset between action-data cycles.

**Initialisation, scope and lifetime**

Action data reset assigns `Unassigned` to this field. It is not loaded from configuration or a database and is not retained as durable state. Its value can remain available across script items within the current action-data cycle, but it must be assigned before a consumer relies on it.

The name “Global” means global to the action's scripts, not global to the Velox process, another action, another service worker or another server. Action cleanup owns the field; scripts should not retain references derived from it beyond execution.

**Variant behaviour**

The value type follows the assigned value and can change. `Unassigned`, `Null`, empty text, zero and `False` are distinct. Implicit numeric, string, date and Boolean conversions can lose precision or raise at runtime, and expressions involving `Null` can propagate `Null`. Establish one type/meaning for the slot within a flow and validate external data before assignment.

- Later scripts can overwrite the value, so document producer/consumer order and avoid hidden dependencies.
- Do not store credentials, large payloads, datasets or live object references.

### Additional Technical Info

`Global10` is one of ten general-purpose `Variant` fields on the current `TvxActionMan`. It lets separate scripts bound to that action exchange a scalar value without defining a named variable.

The ten numbered fields are independent; assigning this slot does not change another slot or the process-wide `Globals` list.

**Related entries**

- [`Globals`](../Globals.md) explains scope selection.
- [`Globals`](Globals.md) is the distinct process-wide named variable list.

### Additional AI Info

To pass a value between two scripts in this action, assign `Global10` before the consumer runs and trace all other writers to that slot. Use [Local10](../Locals/Local10.md) when the value belongs to one script.

<small>Created 2026-07-15</small>
