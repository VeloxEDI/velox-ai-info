---
title: Intf_Vessel_String
description: Provides the exact Vessel Interface.Code token paired with operational reference-interface key 32.
sidebar_position: 369
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - interface
  - operational-reference
  - code
  - constant
---

```Delphi
Intf_Vessel_String = 'Vessel'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Intf_Vessel_String provides the exact Vessel Interface.Code token paired with operational reference-interface key 32.
  if DATA_Interface['Code'].AsString = Intf_Vessel_String then
    Value := Intf_Vessel;
end;
```

### Usage

`Intf_Vessel_String` provides the exact Vessel Interface.Code token paired with operational reference-interface key 32.

#### Value

| Property | Value |
|---|---|
| Script type | `String` |
| Exact value | `Vessel` |
| Database row | `Interface.Num = 32` |
| Numeric partner | `Intf_Vessel = 32` |
| Module row | No (`IsModule = 0`) |
| Fresh-build default | `Active = 0`; `IsConfigured = 0` |

### Additional Technical Info

`Intf_Vessel_String` is the `String` code `Vessel` for operational reference-interface key [`Intf_Vessel`](./Intf_Vessel.md) = 32.

Use it for trusted interface-code comparisons or lookups. It identifies a category only; it does not load Vessel records, select an operation, authenticate a caller or confer access.

#### Behaviour

- Reading the constant returns immutable text without a database query.
- It can be compared with `DATA_Interface['Code'].AsString` or passed to an operation documented to accept an interface code.
- Canonical capitalization is part of the documented token. Database comparison still follows the deployed database collation.
- No native converter currently maps arbitrary interface codes and numbers.

#### Edge cases and quirks

- The database row is seeded inactive/unconfigured and is not a module. A matching code does not enable the category or prove related data exists.
- Do not substitute a display `Description` or `CustomDescription`; those fields may change while `Code` is the technical token.
- The Scriptlet `GetInterfaceForCode` helper interpolates its argument into SQL instead of binding a parameter. Pass this fixed/trusted constant, never raw external text.
- Script String equality and SQL collation are distinct; do not depend on collation to repair whitespace, localization or an altered code.
- A category name does not select a concrete table API or grant authority. Follow the documentation and security checks of the actual consumer.
- Native `GetInterfaceNum`/`GetInterfaceCode` implementations and registrations are commented out.

#### Side effects

Constant access has no side effects. A separate lookup or operation uses its caller's connection, permissions, auditing and transaction context.

#### Errors

The constant cannot fail. Lookup can report not found for a missing/changed deployment row. Untrusted text passed to an interpolating helper can produce malformed SQL; use a constant or parameterized logic.

#### Remarks

Prefer `Intf_Vessel_String` over literal `Vessel` so the category dependency and its numeric pair remain explicit.

#### Related entries

- [`Intf_Vessel`](./Intf_Vessel.md) — numeric key and supported `<!Intf_Vessel!>` tag.
- [`DATA_Interface`](../../Variables/Data/DATA_Interface.md) — dataset for explicit interface-row queries.
- [`ProcessTags`](../../Functions/String/ProcessTags.md) — numeric tag processing; this String name is not a tag.

### Additional AI Info

When binding the selected interface, check whether the destination expects a number or text. Use [Intf_Vessel](Intf_Vessel.md) for the numeric key and `Intf_Vessel_String` for the text value. Match the field to `Interface.Num = 32`.

<small>Created 2026-07-15</small>
