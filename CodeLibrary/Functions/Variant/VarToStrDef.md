---
title: "VarToStrDef"
description: "Converts a Variant to native string and returns a caller-supplied value only for Null."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variant
  - string
  - fallback
  - 'null'
---

```Delphi
Function VarToStrDef( const V : Variant; const ADefault : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := VarToStrDef(Null, '(missing)'); // (missing)
end;
```

### Usage

`VarToStrDef` converts a Variant to Velox string and returns a caller-supplied value only for Null.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `V` | `Variant` (`const`) | Value to test for Null and otherwise convert. |
| `ADefault` | `string` (`const`) | Exact result returned when `V` is Null. It is not used for Empty or conversion failure. |
| Result | `string` | `ADefault` for Null; otherwise the converted Velox string. |

**Errors**

It also does not protect against allocation failure while constructing the result.

### Additional Technical Info

`VarToStrDef` returns `ADefault` when `V` is Null. For every non-Null value it performs the same Velox Variant-to-native-string conversion used by [`VarToStr`](VarToStr.md).

Velox calls its Null predicate first. A Null value bypasses the cast and returns `ADefault`; any other value is assigned to the string result through normal Variant conversion engine.

This means `ADefault` is a Null policy, not a general error default.

**Behaviour and quirks**

- Empty/Unassigned is not Null and normally converts to `''` rather than `ADefault`.
- Empty text remains empty text. Zero and false produce their own textual representations.
- Unlike [`VarToStr`](VarToStr.md), the Null branch does not read `NullAsStringValue`; it always uses this call's `ADefault`.
- Non-Null numeric, date, Currency and Boolean formatting retains the host-dependent rules described for `VarToStr`.
- If `ADefault` is also a possible real conversion result, the caller cannot tell from the returned text whether the source was Null. Test [`VarIsNull`](VarIsNull.md) first when provenance matters.

**Related entries**

- [`VarToWideStrDef`](VarToWideStrDef.md) provides the same Null-only contract for `WideString`.
- [`VarIsNull`](VarIsNull.md) distinguishes the fallback branch explicitly.

### Additional AI Info

Choose a fallback that the destination can distinguish from a valid result. Use [VarToStr](VarToStr.md) when invalid input should follow the conversion-error path.

<small>Created 2026-07-15</small>
