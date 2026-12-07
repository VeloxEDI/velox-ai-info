---
title: "Local8"
description: "Provides scripter-scoped scratch Variant slot 8, which must be explicitly initialised on every execution path."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - locals
  - variant
---

```Delphi
Local8: Variant
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  { Initialise every execution; a reused scripter can retain an old value. }
  Local8 := 'Example local value';
  Value := Local8;
end;
```

### Usage

`Local8` provides script-execution scratch Variant slot 8, which must be explicitly initialised on every execution path.

**Initialisation and reuse quirk**

This slot can still contain a value from a previous record or action execution. Always assign the intended value before reading it.

Always assign a deliberate default/value before the first read on every control-flow path. Do not test an old/`Unassigned` state to infer whether the current execution supplied data.

**Variant behaviour**

The value type follows assignments and can change. `Unassigned`, `Null`, empty text, zero and `False` are distinct. Implicit string/numeric/date/Boolean conversions can raise or lose precision, and `Null` expressions can propagate `Null`. Give the slot one documented type and meaning within the script.

**Side effects, lifetime and safety**

- Assignment changes only this Local value; it does not save data, write a log entry, create output or commit a transaction.
- The value can remain across multiple executions, but it is not durable across a Velox restart.
- Do not use it for asynchronous or cross-action coordination.
- Avoid credentials, personal data, large payloads, datasets and live object references. Use named/typed structures with explicit ownership where appropriate.
- Conversions and operations can raise errors when the current value has an incompatible type.

### Additional Technical Info

`Local8` is a general-purpose `Variant` field on the specific `TvxScripter` that executes this script. It is independent from named `Locals`, all other numbered slots and the fields of every other scripter.

**Related entries**

- [`Locals`](../Locals.md) explains scope and the reuse hazard.
- [`Locals`](Locals.md) is the distinct action-owned named variable list.

### Additional AI Info

Give `Local8` a value on every path through the event, including a record that omits the source field. Use [Global8](../Globals/Global8.md) when the value belongs to multiple scripts in the same action.

<small>Created 2026-07-15</small>
