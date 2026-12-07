---
title: varWord
description: Identifies an unsigned 16-bit Variant integer whose upper half exceeds signed SmallInt range.
sidebar_position: 26
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, word, uint16]
---

```Delphi
varWord = 18
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // VarWord identifies an unsigned 16-bit Variant integer whose upper half exceeds signed SmallInt range.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varWord;
end;
```

### Usage

`varWord` identifies an unsigned 16-bit Variant integer whose upper half exceeds signed SmallInt range.

### Additional Technical Info

`varWord` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$0012` for an unsigned 16-bit integer (0..65,535).

It is distinct from signed [`varSmallInt`](varSmallInt.md): values 32,768..65,535 require the unsigned range, while negative values cannot be Word. packed Variant creation can choose [`varByte`](varByte.md) for smaller unsigned values, so exact tags vary with source and range.

[`VarAsType`](../../Functions/Variant/VarAsType.md) with `varWord` narrows/converts the source. Validate that the value is integral and within range; negative, fractional, invalid-text or oversized input can round, reject or raise a Variant conversion/range/overflow exception.

Current Velox Automation dispatch can remap Word arguments to a signed `varSmallInt` code when the host-global `DispatchUnsignedAsSigned` compatibility setting is enabled. Values above 32,767 cannot preserve meaning through that remapping; make the external interface's signedness explicit.

[`VarType`](../../Functions/Variant/VarType.md) only reads the raw tag. Mask flags before base comparison.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varWord`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
