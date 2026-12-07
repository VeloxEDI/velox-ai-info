---
title: Intf_Address_String
description: Provides the exact Address Interface.Code token paired with reference-interface key 25.
sidebar_position: 305
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - interface
  - reference-data
  - code
  - constant
---

```Delphi
Intf_Address_String = 'Address'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Intf_Address_String provides the exact Address Interface.Code token paired with reference-interface key 25.
  if DATA_Interface['Code'].AsString = Intf_Address_String then
    Value := Intf_Address;
end;
```

### Usage

`Intf_Address_String` provides the exact Address Interface.Code token paired with reference-interface key 25.

#### Value

| Property | Value |
|---|---|
| Script type | `String` |
| Exact value | `Address` |
| Database row | `Interface.Num = 25` |
| Numeric partner | `Intf_Address = 25` |
| Module row | No (`IsModule = 0`) |
| Fresh-build default | `Active = 0`; `IsConfigured = 0` |

### Additional Technical Info

`Intf_Address_String` is the `String` code for the Address reference interface. Its exact value is `Address`, paired with numeric key [`Intf_Address`](./Intf_Address.md) = 25.

Use the constant for trusted interface-code comparisons and lookups. It identifies a category name only; it neither loads reference data nor verifies that the category is active or populated.

#### Behaviour

- Reading the constant returns immutable text and performs no lookup.
- It can be compared with `DATA_Interface['Code'].AsString` or passed to a trusted code-based lookup.
- Exact capitalization documents the canonical stored token. SQL comparison behavior still follows the target database collation.
- The paired numeric key is not computed from this String at runtime.

#### Edge cases and quirks

- The row is not a module and is seeded inactive/unconfigured. A matching code does not prove that the category is enabled or that any Address reference record exists.
- Script String equality and database collation are separate. Do not use altered case, added whitespace or a localized display label as a substitute for the constant.
- `GetInterfaceForCode` in the Scriptlet performs a database query but interpolates its argument into SQL rather than binding a parameter. Pass this fixed/trusted constant, not external unvalidated text.
- The native `GetInterfaceNum` and `GetInterfaceCode` implementations and registrations are commented out; there is no current general converter.
- Database `Description` and `CustomDescription` can be presentation fields. They are not replacements for the stable `Code` token.

#### Side effects

Reading or comparing the constant has no side effects. A separate database lookup uses the caller's connection, permissions and transaction context.

#### Errors

The constant cannot fail. A lookup can report not found when the deployed row is absent or changed. Passing untrusted text to the interpolating Scriptlet helper can produce malformed SQL; use a constant or parameterized application logic.

#### Remarks

Prefer `Intf_Address_String` over the literal `Address` to make the interface-category dependency explicit and keep it paired with key 25.

#### Related entries

- [`Intf_Address`](./Intf_Address.md) — numeric key and supported `<!Intf_Address!>` tag.
- [`DATA_Interface`](../../Variables/Data/DATA_Interface.md) — dataset for explicit interface-row queries.
- [`ProcessTags`](../../Functions/String/ProcessTags.md) — numeric tag processing; this String name is not a tag.

### Additional AI Info

When binding the selected interface, check whether the destination expects a number or text. Use [Intf_Address](Intf_Address.md) for the numeric key and `Intf_Address_String` for the text value. Match the field to `Interface.Num = 25`.

<small>Created 2026-07-15</small>
