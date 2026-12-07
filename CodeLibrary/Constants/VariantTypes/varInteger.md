---
title: varInteger
description: Identifies a signed 32-bit Variant integer, while packed creation may choose narrower tags for the same numeric value.
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, integer, longint]
---

```Delphi
varInteger = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // VarInteger identifies a signed 32-bit Variant integer, while packed creation may choose narrower tags for the same numeric value.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varInteger;
end;
```

### Usage

`varInteger` identifies a signed 32-bit Variant integer, while packed creation may choose narrower tags for the same numeric value.

### Additional Technical Info

`varInteger` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$0003` for a signed 32-bit integer (-2,147,483,648..2,147,483,647), corresponding to the `Integer`/`LongInt` width.

The current Velox Variant engine defaults `PackVarCreation` to true and may store a small integer using [`varByte`](varByte.md), [`varShortInt`](varShortInt.md), [`varWord`](varWord.md) or [`varSmallInt`](varSmallInt.md). The same mathematical value can therefore have a different exact tag depending on its source, declared range or explicit cast.

Use exact comparison when a provider's physical representation matters. For business numeric logic, accept the intended numeric family and then validate/convert to the required range. [`VarAsType`](../../Functions/Variant/VarAsType.md) with `varInteger` forces a conversion and can raise for invalid, fractional or overflowing sources.

Automation dispatch can also map some unsigned values to signed codes under host-global compatibility setting. Do not persist `TVarType` values as a cross-system schema.

[`VarType`](../../Functions/Variant/VarType.md) only reads the code; mask away array/by-reference flags for base classification. Arithmetic can promote or change the resulting tag.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varInteger`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
