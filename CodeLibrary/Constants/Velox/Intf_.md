---
title: Intf_
description: "Intf_ records an unsupported Code Library collision created by six blank reserved interface registrations and explains why scripts must not use it."
sidebar_position: 303
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - interface
  - reserved
  - generator-quirk
  - do-not-use
---

```Delphi
Intf_ = 18
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Do not use Intf_; select the named interface required by the flow.
  Value := Intf_Order;
end;
```

### Usage

`Intf_` records an unsupported Code Library collision created by six blank reserved interface registrations and explains why scripts must not use it.

### Additional Technical Info

> Do not use `Intf_` in scripts or configuration.

`Intf_` is not a supported Velox interface identifier.

The current `_Index.json` declaration displays `Intf_ = 18`. That value is a generator/index collision artefact, not a stable public contract for reserved interface 18.

#### Generated declaration

This declaration reports the current Code Library snapshot only. It must not be used as proof of the effective runtime value.

#### Behaviour

No reliable supported behaviour is defined for this name. Scripts should select a complete named constant such as `Intf_Order`, `Intf_ASN` or `Intf_Partner`.

The six database rows are placeholders. Their blank codes and inactive flags do not assign them a shared interface meaning.

#### Edge cases and quirks

- Duplicate compile-time registrations mean the Code Library record cannot identify which definition, if any, a particular script compiler lookup will resolve. The documentation does not infer runtime duplicate-name behavior from the index snapshot.
- The displayed value 18 is neither the first registration (14) nor the last registration (19), reinforcing that it is not a canonical reserved value.
- `<!Intf_!>` is not a valid Velox numeric tag because the name is absent from `gVeloxConstMap`; tag processing raises an invalid-tag exception.
- There is no supported String partner. Do not construct or use `Intf__String`.
- Do not use numeric literals 14-19 as substitute interface identifiers. They remain reserved database keys without public module/reference semantics.
- Future generator or importer correction may remove or change this page. That is expected and should not be treated as a compatibility break for supported scripts.

#### Side effects

Reading a compile-time name has no intrinsic side effect, but relying on this collision can select an unintended value and direct later database work at a reserved row.

#### Errors

Compilation or evaluation may vary with duplicate-registration handling. Configuration tag expansion always rejects `Intf_` in the current product. Database consumers can also fail or behave incorrectly because rows 14-19 have blank codes and no configured interface role.

#### Remarks

This page documents a known product/importer defect so technical users and AI agents do not mistake generated visibility for supported API status. Use only complete named interface entries documented in this folder.

#### Related entries

- [`Intf_Order`](./Intf_Order.md) — supported module identifier example.
- [`Intf_ASN`](./Intf_ASN.md) — supported module identifier with its paired String code.
- [`ProcessTags`](../../Functions/String/ProcessTags.md) — rejects names absent from the numeric Velox tag map.

### Additional AI Info

When choosing a companion entry for `Intf_`, consider [Intf_Order](Intf_Order.md) — identifies the Order module by its fixed Interface.Num value 1 for scripts, database references and Velox numeric tags.

<small>Created 2026-07-15</small>
