---
title: Intf_Shipment_String
description: Provides the exact Shipment Interface.Code token paired with numeric interface identifier 4.
sidebar_position: 353
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - interface
  - module
  - code
  - constant
---

```Delphi
Intf_Shipment_String = 'Shipment'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Intf_Shipment_String provides the exact Shipment Interface.Code token paired with numeric interface identifier 4.
  if DATA_Interface['Code'].AsString = Intf_Shipment_String then
    Value := Intf_Shipment;
end;
```

### Usage

`Intf_Shipment_String` provides the exact Shipment Interface.Code token paired with numeric interface identifier 4.

#### Value

| Property | Value |
|---|---|
| Script type | `String` |
| Exact value | `Shipment` |
| Database row | `Interface.Num = 4` |
| Numeric partner | `Intf_Shipment = 4` |
| Module row | Yes (`IsModule = 1`) |
| Fresh-build default | `Active = 1`; `IsConfigured = 0` |

### Additional Technical Info

`Intf_Shipment_String` is the `String` code for the Shipment module interface. Its exact value is `Shipment`, paired with [`Intf_Shipment`](./Intf_Shipment.md) and database key 4.

Use this constant for interface-code fields, trusted code lookups and comparisons. Use the numeric partner where Velox expects `Interface.Num` or `InterfaceNum`.

#### Behaviour

- The value is an immutable compile-time String; reading it performs no lookup or validation.
- It can be compared with `DATA_Interface['Code'].AsString` or passed to a helper that explicitly accepts an interface code.
- The constant preserves the database token's exact spelling and capitalization.
- The numeric and String constants are separate registrations maintained alongside the database seed data.

#### Edge cases and quirks

- Do not add spaces to compound codes: `Shipment` is the stored code even where a user-facing description may contain spaces.
- Script String comparison and SQL comparison are different operations. A database lookup follows the target database's collation; do not rely on that collation to correct altered spelling or whitespace.
- The Scriptlet `GetInterfaceForCode` helper performs a database lookup and interpolates its argument into SQL rather than binding a parameter. Pass only a trusted/validated constant such as this one, not untrusted external text.
- The constant does not prove that the Shipment row is licensed, enabled, configured or active. A fresh database uses `Active = 1` and `IsConfigured = 0`, but deployed state can differ.
- No native `GetInterfaceNum`/`GetInterfaceCode` converter is currently registered; those implementations and registrations are commented out.

#### Side effects

Reading or comparing the constant has no side effects. A lookup or database operation that receives it has the effects and permissions of that operation.

#### Errors

The constant itself cannot fail. Code-based lookup can report the interface as not found when the deployed row is absent or its code has changed. Unsafe concatenation of untrusted text into the Scriptlet lookup can also produce malformed SQL; use the fixed constant or parameterized application logic.

#### Remarks

Prefer this constant over the literal `Shipment` so the intent is searchable and remains visibly paired with interface number 4.

#### Related entries

- [`Intf_Shipment`](./Intf_Shipment.md) — numeric key and supported `<!Intf_Shipment!>` tag.
- [`DATA_Interface`](../../Variables/Data/DATA_Interface.md) — reusable dataset commonly used to load interface row data.
- [`ProcessTags`](../../Functions/String/ProcessTags.md) — numeric Velox-tag processing; this String name is deliberately not a tag.

### Additional AI Info

When binding the selected interface, check whether the destination expects a number or text. Use [Intf_Shipment](Intf_Shipment.md) for the numeric key and `Intf_Shipment_String` for the text value. Match the field to `Interface.Num = 4`.

<small>Created 2026-07-15</small>
