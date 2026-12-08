---
title: "IsNullorEmpty"
description: "Tests whether a Variant is null, empty, clear or reduces to empty trimmed text under Velox's rules."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - variant
  - "null"
  - empty
---

```Delphi
Function IsNullorEmpty( const aValue : variant) : boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // IsNullorEmpty tests whether a Variant is null, empty, clear or reduces to empty trimmed text under Velox's rules.
  Value := IsNullorEmpty(Null);
  // Returns True through the explicit Null predicate.
end;
```

### Usage

`IsNullorEmpty` tests whether a Variant is null, empty, clear or reduces to empty trimmed text under Velox's rules.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aValue` | `Variant`, `const` | Value to classify. Conversion is attempted only after the explicit state, string and numeric branches. |

**Returns**

| Input category | Result |
|---|---|
| [`VarIsNull`](../Variant/VarIsNull.md), `VarIsEmpty` or `VarIsClear` | `True` |
| String Variant | Whether `Trim(aValue) = ''` |
| Numeric Variant, including numeric zero | `False` |
| Other Variant type | Whether `Trim(VarToStr(aValue)) = ''`, if conversion succeeds |

**Behaviour**

`Null`, unassigned/Empty and clear values are deterministically empty under their Velox Variant predicates. Empty and whitespace-only string Variants are empty after Velox [`Trim`](../String/Trim.md). Numeric values are always considered nonempty, regardless of magnitude.

Other types are converted with Velox `VarToStr`, trimmed and compared with the empty string. This fallback makes the result dependent on whether and how that Variant type supports string conversion.

**Errors**

The explicit state and numeric checks avoid conversion errors for those categories.

### Additional Technical Info

`IsNullorEmpty` classifies a `Variant` through explicit Null/Empty/clear checks, a trimmed-string branch, a numeric branch and finally a string-conversion fallback. It is Velox's documented absence predicate; numeric zero is deliberately considered present.

The branch order is significant: type predicates run before any direct equality or general conversion, string values are trimmed, and all numeric values exit `False` without formatting.

**Edge cases and quirks**

- Numeric zero is `False` (not empty). Use a separate zero rule when zero is also absent for a particular field.
- `False` is not explicitly an empty state. Its fallback string representation is normally nonempty, so it returns `False`.
- String trimming occurs only after the Variant is identified as string. The exact characters removed are those recognised by the deployed `Trim` implementation.
- Variant arrays, interfaces, dispatch values, custom variants and other complex values are not automatically empty. `VarToStr` can return text or raise because no conversion exists.
- A string containing an embedded null character is still a string and is not truncated by this implementation; trimming/comparison use string length.
- Process-wide Variant string-conversion settings can influence the fallback for applicable types.

**Side effects**

The function does not mutate the Variant. A custom Variant type could execute its own conversion logic when `VarToStr` is called; any side effects of that custom handler are outside this wrapper's control.

**Remarks**

This function is safer for absence testing than direct `Variant = Null`, but its name still represents Velox's particular policy. Define separately whether numeric zero, Boolean false, an empty array or an inactive object should count as absent in the owning configuration field.

**Related entries**

- [`IsNullorZero`](IsNullorZero.md) uses direct Variant equality and has different Null/coercion semantics.
- [`CheckBoolean`](CheckBoolean.md) converts a present Variant to Boolean.
- [`Testing values`](../../ScriptingGuide/TestingValues.md) distinguishes common Variant states.

### Additional AI Info

A numeric zero counts as a value. Null, empty text and whitespace-only text count as empty. Use [VarIsNull](../Variant/VarIsNull.md) when only an explicit Null should select the fallback.

<small>Created 2026-07-15</small>
