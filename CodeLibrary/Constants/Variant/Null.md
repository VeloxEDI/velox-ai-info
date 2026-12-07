---
title: 'Null'
description: Returns a fresh explicit-missing Variant of type varNull, with deterministic predicate tests but global-rule-dependent comparisons and conversions.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, 'null', missing, database]
---

```Delphi
function Null: Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Candidate: Variant;
begin
  // Read a fresh explicit-missing Variant of type varNull, with deterministic predicate tests but global-rule-dependent comparisons and conversions.
  Candidate := Value;
  if VarIsNull(Candidate) then
    Value := '(missing)'
  else
    Value := VarToStr(Candidate);
end;
```

### Usage

Returns a fresh explicit-missing Variant of type varNull, with deterministic predicate tests but global-rule-dependent comparisons and conversions.

### Additional Technical Info

`Null` returns a Variant whose base type is [`varNull`](../VariantTypes/varNull.md) (1). It represents an explicitly unknown or missing value, commonly returned by nullable dataset fields and Velox mapping/conversion helpers. It is still an assigned Variant and is different from [`Unassigned`](Unassigned.md), empty text, zero, `False`, a nil interface and an absent object reference.

Although shown in the Constants group, this is a zero-argument function-backed sentinel. Modified Velox Scripting registers the declaration and binds the current function. Each evaluation clears its result and sets `VType` to `varNull`; there is no mutable global Null object.

**Test before converting**

Use [`VarIsNull`](../../Functions/Variant/VarIsNull.md) for a deterministic state test or [`VarType`](../../Functions/Variant/VarType.md) when the exact type code is needed. Their defaults are loose, but native host code can change them to strict or error behavior.

Two important exceptions are deliberate:

- [`VarToStr`](../../Functions/Variant/VarToStr.md) returns the process-global `NullAsStringValue`, initially `''`.
- The modified Velox Scripting runtime routes Variant-to-script `string`, `WideString` and `UnicodeString` conversion through `VarToStr` specifically to avoid Null conversion errors. This produces empty text under the default but loses the fact that the source was Null.

[`VarToStrDef`](../../Functions/Variant/VarToStrDef.md) supplies an explicit Null-only string fallback. Test first when `''` or the fallback could also be a real value and provenance matters.

**Effects and boundaries**

Creating or assigning the inline sentinel performs no I/O and mutates no Velox configuration. Assignment replaces the destination Variant's previous value. Arithmetic, ordering, Boolean conversion and assignment to strongly typed destinations should not be used as implicit missing-value policies; branch explicitly and decide the integration's required fallback/error behavior.

### Additional AI Info

Use a missing database value and an empty string as separate checks. Test for `Null` using [VarIsNull](../../Functions/Variant/VarIsNull.md) before converting the value to text.

<small>Created 2026-07-15</small>
