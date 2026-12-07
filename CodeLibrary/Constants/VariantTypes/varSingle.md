---
title: varSingle
description: Identifies a 32-bit binary floating-point Variant with substantially less precision and range than varDouble.
sidebar_position: 18
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, single, floating-point]
---

```Delphi
varSingle = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // VarSingle identifies a 32-bit binary floating-point Variant with substantially less precision and range than varDouble.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varSingle;
end;
```

### Usage

`varSingle` identifies a 32-bit binary floating-point Variant with substantially less precision and range than varDouble.

### Additional Technical Info

`varSingle` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$0004` for a 32-bit binary floating-point payload, with roughly 6-9 significant decimal digits. It can represent signed zero, infinity and NaN as well as finite values.

Converting a [`varDouble`](varDouble.md), Int64, Currency or precise decimal text to Single can lose significant digits, overflow to a special value or raise. Most decimal fractions are not exact even when in range. Do not use this representation for money, identifiers, hashes or precision-sensitive totals.

Exact tag checking is a storage test. Validate semantic range/precision and explicitly convert only when a receiving interface requires Single.

[`VarAsType`](../../Functions/Variant/VarAsType.md) requests the conversion; [`VarType`](../../Functions/Variant/VarType.md) merely reads the raw tag. Mask array/reference flags before comparing the base code.

When serialising, establish how NaN and infinities are handled because many database, JSON and partner formats reject them.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varSingle`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
