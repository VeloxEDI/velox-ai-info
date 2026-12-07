---
title: varNull
description: "varNull identifies the explicit Null Variant state whose conversions and comparisons depend on Velox shared across the Velox process rules."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, 'null', missing]
---

```Delphi
varNull = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // Use varNull when choosing the value to pass to the script.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varNull;
end;
```

### Usage

`varNull` identifies the explicit Null Variant state whose conversions and comparisons depend on Velox shared across the Velox process rules.

### Additional Technical Info

`varNull` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$0001`. It represents an explicitly unknown or missing Variant, including the value returned by [`Null`](../Variant/Null.md) and nullable data sources.

Null is assigned and differs from [`varEmpty`](varEmpty.md), empty text, zero, false, a nil interface and an absent object. Use [`VarIsNull`](../../Functions/Variant/VarIsNull.md) for the semantic test; it is clearer and resolves special by-reference Variant wrapper.

Current Velox defaults `NullStrictConvert=True`, so ordinary casts to non-Variant values can raise. Null equality and ordering also use process-global rules that native host code can change. Modified Velox Scripting deliberately routes Variant-to-script-string conversion through [`VarToStr`](../../Functions/Variant/VarToStr.md); with the default `NullAsStringValue`, this produces `''` and loses Null provenance.

Technical mappings should test Null before conversion and choose a business outcome explicitly. Do not rely on `Value = Null`, truthiness, an empty formatted string or a persisted numeric type code.

[`VarType`](../../Functions/Variant/VarType.md) returns the raw tag without conversion. A canonical Null has no flags; mask when inspecting externally supplied representations.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varNull`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
