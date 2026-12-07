---
title: Intf_Holiday
description: Identifies the Holiday operational reference interface by fixed Interface.Num value 34 for scripts, database references and numeric tags.
sidebar_position: 322
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - interface
  - operational-reference
  - identifier
  - constant
---

```Delphi
Intf_Holiday = 34
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Identifies the Holiday operational reference interface by fixed Interface.Num value 34 for scripts, database references and numeric tags.
  if DATA_Interface['Num'].AsInteger = Intf_Holiday then
    Value := Intf_Holiday_String;
end;
```

### Usage

`Intf_Holiday` identifies the Holiday operational reference interface by fixed Interface.Num value 34 for scripts, database references and numeric tags.

#### Value

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `34` |
| Database row | `Interface.Num = 34` |
| Interface code | `Holiday` |
| Module row | No (`IsModule = 0`) |
| Fresh-build default | `Active = 0`; `IsConfigured = 0` |

### Additional Technical Info

`Intf_Holiday` is the `LongInt` identifier for the Holiday operational reference interface. Its fixed value is `34`, paired with exact code `Holiday` in the `Interface` table.

The name identifies an interface category. It does not by itself expose Holiday records, select a database operation, execute a module, authenticate a caller or grant permissions.

Configuration processed by `ProcessVeloxTags` can replace `<!Intf_Holiday!>` with decimal text `34`.

#### Behaviour

- Constant access returns an immutable number without loading or validating current database state.
- Use it only where a consumer explicitly accepts an interface number or `InterfaceNum`.
- Numeric tag expansion emits an unquoted number suitable for the surrounding configuration syntax when that syntax expects one.
- [`Intf_Holiday_String`](./Intf_Holiday_String.md) is a separately registered String code, not a runtime conversion result.

#### Edge cases and quirks

- The current seed row is inactive, unconfigured and not a module. The identifier does not enable the Holiday category or prove that related data exists.
- A generic interface key does not establish the accepted operation. Verify the target function, field, relationship or query before passing 34.
- Category identity is not authorization. In particular, an identifier named Application, User, Setting, Mapping, Event or Issue does not bypass the product's normal permissions and validation paths.
- Database state can change independently of the compiled executable; query `Interface` when current state matters.
- The source/import/tag/database definitions are maintained in parallel. Treat disagreement as mixed product/data versions.
- The String partner is not a numeric tag, and numeric tags are available only for names explicitly entered in `gVeloxConstMap`.

#### Side effects

Reading or comparing the constant has no side effects. Downstream operations retain their own database, audit, security and transaction effects.

#### Errors

The constant cannot fail. A consumer can reject a reference-interface key, fail to find the deployed row or deny the requested operation. An unknown `<!...!>` tag raises an invalid-tag exception.

#### Remarks

Prefer the named constant over literal `34`. It preserves category intent while making clear that the number belongs to the Interface key space.

#### Related entries

- [`Intf_Holiday_String`](./Intf_Holiday_String.md) — exact String code for this category.
- [`DATA_Interface`](../../Variables/Data/DATA_Interface.md) — dataset for explicit interface-row queries.
- [`ProcessTags`](../../Functions/String/ProcessTags.md) — expands the supported numeric tag.

### Additional AI Info

When binding the selected interface, check whether the destination expects a number or text. Use `Intf_Holiday` for the numeric key and [Intf_Holiday_String](Intf_Holiday_String.md) for the text value. Match the field to `Interface.Num = 34`.

<small>Created 2026-07-15</small>
