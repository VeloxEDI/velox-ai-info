---
title: Intf_Invoice
description: Identifies the Invoice module by its fixed Interface.Num value 3 for scripts, database references and Velox numeric tags.
sidebar_position: 324
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - interface
  - module
  - identifier
  - constant
---

```Delphi
Intf_Invoice = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Intf_Invoice identifies the Invoice module by its fixed Interface.Num value 3 for scripts, database references and Velox numeric tags.
  if DATA_Interface['Num'].AsInteger = Intf_Invoice then
    Value := Intf_Invoice_String;
end;
```

### Usage

`Intf_Invoice` identifies the Invoice module by its fixed Interface.Num value 3 for scripts, database references and Velox numeric tags.

#### Value

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `3` |
| Database row | `Interface.Num = 3` |
| Interface code | `Invoice` |
| Module row | Yes (`IsModule = 1`) |
| Fresh-build default | `Active = 0`; `IsConfigured = 0` |

### Additional Technical Info

`Intf_Invoice` is the `LongInt` identifier for the Invoice module interface. Its value is the fixed `Interface.Num` key `3`.

Use the numeric constant where Velox expects an interface key or `InterfaceNum`. Use [`Intf_Invoice_String`](./Intf_Invoice_String.md) where an interface code is required.

`InitVeloxConstMap` also adds the exact name `Intf_Invoice` and value 3 to the case-insensitive Velox tag dictionary.

```text
<!Intf_Invoice!>
```

#### Behaviour

- The value is a compile-time constant. Reading it performs no database query and does not inspect the current `Interface` row.
- It is suitable for numeric comparisons with `DATA_Interface['Num']`, `InterfaceNum` foreign keys and functions that explicitly accept an interface number.
- The paired String constant is separately registered. Velox does not calculate either member of the pair from the other at runtime.
- Tag lookup is case-insensitive for the name between `<!` and `!>`; replacement emits an unquoted decimal string.

#### Edge cases and quirks

- The constant establishes identity only. It does not prove that the Invoice module is licensed, enabled, configured, active or valid for the current action.
- A fresh database sets `Active = 0` and `IsConfigured = 0` for this row. Administrators and upgrades can change row state without changing the compiled constant.
- Interface numbers 14-19 are reserved blank rows, so the numeric sequence is intentionally sparse between module interfaces 1-13 and reference interfaces 20 onward.
- The source constants and seed data are maintained in parallel rather than generated dynamically at runtime. Treat a source/database disagreement as a deployment-version problem.
- Numeric tags exist only for names deliberately entered in `gVeloxConstMap`. Do not assume every script constant is a valid Velox tag.

#### Side effects

Reading or comparing the constant has no side effects. Operations that consume it may read or modify data associated with interface 3; their own documentation controls those effects.

#### Errors

The constant itself cannot fail. A database operation can still fail when the corresponding row is absent, inactive, inaccessible or inconsistent with the deployed product version. An unknown `<!...!>` tag causes tag processing to raise an invalid-tag exception rather than leaving the token unchanged.

#### Remarks

Prefer this named constant over the literal `3`. It preserves the business meaning in scripts and protects the script from accidental renumbering assumptions.

#### Related entries

- [`Intf_Invoice_String`](./Intf_Invoice_String.md) — exact String code for the same interface.
- [`DATA_Interface`](../../Variables/Data/DATA_Interface.md) — reusable dataset commonly used to load interface row data.
- [`ProcessTags`](../../Functions/String/ProcessTags.md) — expands supported `<!...!>` numeric tags in configuration text.

### Additional AI Info

When binding the selected interface, check whether the destination expects a number or text. Use `Intf_Invoice` for the numeric key and [Intf_Invoice_String](Intf_Invoice_String.md) for the text value. Match the field to `Interface.Num = 3`.

<small>Created 2026-07-15</small>
