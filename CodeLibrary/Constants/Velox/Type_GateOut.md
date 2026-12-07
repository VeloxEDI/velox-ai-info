---
title: Type_GateOut
description: Identifies the Gate Out container-movement type as fresh-build ContainerMove_Type.Num value 2.
sidebar_position: 511
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - container-movement
  - constant
---

```Delphi
Type_GateOut = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Type_GateOut; // 2
end;
```

### Usage

`Type_GateOut` identifies the Gate Out container-movement type as fresh-build ContainerMove_Type.Num value 2.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `2` |
| Paired text | [`Type_GateOut_String`](./Type_GateOut_String.md) = `GateOut` |
| Database domain | `ContainerMove_Type.Num` / `.Code` |
| Data field | `ContainerMove.MovementTypeNum` |

### Additional Technical Info

`Type_GateOut` is the `LongInt` identifier for the **Gate Out** container-movement type. Its fixed value is `2`, paired with [`Type_GateOut_String`](./Type_GateOut_String.md).

It identifies a movement type only. It does not create a `ContainerMove`, record a physical gate event, validate a container or trigger a workflow.

Velox declares and registers fixed value `2`.

**Behaviour**

Use the numeric value only when the target deployment retains the seeded row identity. Use the exact code only where caller logic or database lookup explicitly expects it; there is no fixed script converter.

**Edge cases and quirks**

- `ContainerMove_Type.Num` is an identity key and the table is application-scoped/extensible. The constant matches the fresh-build insertion order, not every conceivable migrated or independently populated database.
- The code has no space (`GateIn`/`GateOut`), while the seeded Description contains a space.
- The tag expansion produces the number `2`, not the code `GateOut`.
- Reading a type does not prove that a container crossed a gate or that an event row exists.
- Velox Scripting retains no movement-type domain after the integer/string is evaluated; values 1 and 2 overlap other families.

**Side effects**

Reading `Type_GateOut`, comparing it, or expanding its tag has no I/O or state-changing effect.

**Errors**

Persisting a number that does not identify a row in the target deployment can fail the `MovementTypeNum` foreign key.

**Remarks**

It does not create or process a container movement.

**Related entries**

- [`Type_GateOut_String`](./Type_GateOut_String.md) is the paired movement code.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use `Type_GateOut` for the numeric key and [Type_GateOut_String](Type_GateOut_String.md) for the text value. Match the field to `ContainerMove_Type.Num` / `.Code`.

<small>Created 2026-07-15</small>
