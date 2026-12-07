---
title: TVarType
description: Stores the raw 16-bit Variant base code and representation flags returned by VarType.
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, type, vartype, variant, tag, mask, flags]
---

```Delphi
TVarType = Word
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
  TypeCode: TVarType;
begin
  // TVarType stores the raw 16-bit Variant base code and representation flags returned by VarType.
  SampleValue := Value;
  TypeCode := VarType(SampleValue);
  Value := TypeCode;
end;
```

### Usage

`TVarType` stores the raw 16-bit Variant base code and representation flags returned by VarType.

### Additional Technical Info

`TVarType` is an unsigned 16-bit [`Word`](Word.md) used for a Variant's physical type metadata. [`VarType`](../../Functions/Variant/VarType.md) returns the raw top-level `TVarData.VType` field without conversion, masking or dereferencing.

It is not a closed enumeration. The low 12 bits hold a built-in or custom base number; higher bits can describe representation:

```Delphi
Code := VarType(Value);
Base := Code and varTypeMask;
IsArray := (Code and varArray) <> 0;
IsByRef := (Code and varByRef) <> 0;
```

| Role | Registered members |
|---|---|
| Empty/missing | [`varEmpty`](../../Constants/VariantTypes/varEmpty.md), [`varNull`](../../Constants/VariantTypes/varNull.md) |
| Signed integers | [`varShortInt`](../../Constants/VariantTypes/varShortInt.md), [`varSmallInt`](../../Constants/VariantTypes/varSmallInt.md), [`varInteger`](../../Constants/VariantTypes/varInteger.md), [`varInt64`](../../Constants/VariantTypes/varInt64.md) |
| Unsigned integers | [`varByte`](../../Constants/VariantTypes/varByte.md), [`varWord`](../../Constants/VariantTypes/varWord.md), [`varLongWord`](../../Constants/VariantTypes/varLongWord.md) |
| Floating/fixed/date | [`varSingle`](../../Constants/VariantTypes/varSingle.md), [`varDouble`](../../Constants/VariantTypes/varDouble.md), [`varCurrency`](../../Constants/VariantTypes/varCurrency.md), [`varDate`](../../Constants/VariantTypes/varDate.md) |
| Strings | [`varOleStr`](../../Constants/VariantTypes/varOleStr.md), [`varString`](../../Constants/VariantTypes/varString.md), [`varUString`](../../Constants/VariantTypes/varUString.md), internal [`varStrArg`](../../Constants/VariantTypes/varStrArg.md) |
| Interfaces/status | [`varDispatch`](../../Constants/VariantTypes/varDispatch.md), [`varUnknown`](../../Constants/VariantTypes/varUnknown.md), [`varError`](../../Constants/VariantTypes/varError.md) |
| Nested/special | [`varVariant`](../../Constants/VariantTypes/varVariant.md), host-managed [`varAny`](../../Constants/VariantTypes/varAny.md) |
| Mask/flags | [`varTypeMask`](../../Constants/VariantTypes/varTypeMask.md), [`varArray`](../../Constants/VariantTypes/varArray.md), [`varByRef`](../../Constants/VariantTypes/varByRef.md) |

- With default `PackVarCreation=True`, equal numeric values can have different exact integer/floating tags according to their source and range. Use exact codes for representation decisions, not as the only business numeric test.
Converting either to a default value can erase that distinction.

### Additional AI Info

For a real script declaration that uses `TVarType`, start with [VarType](../../Functions/Variant/VarType.md), [VarAsType](../../Functions/Variant/VarAsType.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
