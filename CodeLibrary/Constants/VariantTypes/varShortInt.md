---
title: varShortInt
description: "varShortInt identifies a signed 8-bit Variant integer that can be selected automatically by Velox's packed numeric creation."
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, shortint, integer]
---

```Delphi
varShortInt = 16
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // VarShortInt identifies a signed 8-bit Variant integer that can be selected automatically by Velox's packed numeric creation.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varShortInt;
end;
```

### Usage

`varShortInt` identifies a signed 8-bit Variant integer that can be selected automatically by Velox's packed numeric creation.

### Additional Technical Info

`varShortInt` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$0010` for a signed 8-bit integer (-128..127).

With default `PackVarCreation=True`, a value created from a suitably ranged signed type can retain this compact tag. The same number supplied as a normal script integer may instead be [`varInteger`](varInteger.md), so the exact code describes storage rather than a different mathematical kind.

[`VarAsType`](../../Functions/Variant/VarAsType.md) can request `varShortInt`. Validate range and integrality first: negative values below -128, values above 127, invalid text or fractional numeric input can cause narrowing, rounding or a Variant conversion/range/overflow exception depending on the source operation.

Automation compatibility settings can remap unsigned arguments to signed representations, but that does not make signed and unsigned byte contracts interchangeable. Preserve whether a protocol field is signed.

[`VarType`](../../Functions/Variant/VarType.md) performs no conversion. Mask flags before a base comparison.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varShortInt`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
