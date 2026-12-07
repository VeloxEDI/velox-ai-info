---
title: Type_GateOut_String
description: Provides the exact GateOut container-movement code paired with Type_GateOut for Velox container records.
sidebar_position: 512
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - container-movement
  - string-constant
---

```Delphi
Type_GateOut_String = 'GateOut'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Type_GateOut_String; // 'GateOut'
end;
```

### Usage

`Type_GateOut_String` provides the exact GateOut container-movement code paired with Type_GateOut for Velox container records.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `GateOut` |
| Paired number | [`Type_GateOut`](./Type_GateOut.md) = `2` |
| Database domain | `ContainerMove_Type.Num` / `.Code` |
| Data field | `ContainerMove.MovementTypeNum` |

### Additional Technical Info

`Type_GateOut_String` is the exact `String` code for the **Gate Out** container-movement type. Its value is `GateOut`, paired with [`Type_GateOut`](./Type_GateOut.md) value `2`.

It identifies a movement type only. It does not create a `ContainerMove`, record a physical gate event, validate a container or trigger a workflow.

**Behaviour**

Use the numeric value only when the target deployment retains the seeded row identity. Use the exact code only where caller logic or database lookup explicitly expects it; there is no fixed script converter.

**Edge cases and quirks**

- `ContainerMove_Type.Num` is an identity key and the table is application-scoped/extensible. The constant matches the fresh-build insertion order, not every conceivable migrated or independently populated database.
- The code has no space (`GateIn`/`GateOut`), while the seeded Description contains a space.
- The String identifier is not a tag-map entry.
- Reading a type does not prove that a container crossed a gate or that an event row exists.
- Velox Scripting retains no movement-type domain after the integer/string is evaluated; values 1 and 2 overlap other families.

**Side effects**

Reading `Type_GateOut_String`, comparing it has no I/O or state-changing effect.

**Errors**

Persisting a number that does not identify a row in the target deployment can fail the `MovementTypeNum` foreign key.

**Remarks**

It does not create or process a container movement.

**Related entries**

- [`Type_GateOut`](./Type_GateOut.md) is the paired numeric identifier.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use [Type_GateOut](Type_GateOut.md) for the numeric key and `Type_GateOut_String` for the text value. Match the field to `ContainerMove_Type.Num` / `.Code`.

<small>Created 2026-07-15</small>
