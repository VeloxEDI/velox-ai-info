---
title: varLongWord
description: "varLongWord identifies an unsigned 32-bit Variant integer using Velox's deprecated name for the current varUInt32 code."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, longword, uint32]
---

```Delphi
varLongWord = 19
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // VarLongWord identifies an unsigned 32-bit Variant integer using Velox's deprecated name for the current varUInt32 code.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varLongWord;
end;
```

### Usage

`varLongWord` identifies an unsigned 32-bit Variant integer using Velox's deprecated name for the current varUInt32 code.

### Additional Technical Info

`varLongWord` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$0013` for an unsigned 32-bit integer (0..4,294,967,295). Current Velox keeps the same numeric code under the preferred name `varUInt32` and marks `varLongWord` deprecated; Velox exposes the legacy name only.

Values above signed 32-bit maximum cannot fit a script `LongInt`. Preserve them in a capable Variant/native field or use validated decimal text when the consuming script API is signed-only. Converting through Double remains exact for all UInt32 values, but that habit becomes unsafe for wider identifiers and obscures the intended integer contract.

Current Velox Automation dispatch has a host-global `DispatchUnsignedAsSigned` compatibility switch. When enabled, an unsigned 32-bit dispatch argument is re-tagged as `varInteger`, so values above `MaxInt` cannot retain the same unsigned meaning. Treat COM/provider behavior as part of the interface contract.

[`VarAsType`](../../Functions/Variant/VarAsType.md) can request code 19 and raises on negative/out-of-range input. Packed Variant creation may select a narrower unsigned tag for smaller values.

Mask [`VarType`](../../Functions/Variant/VarType.md) when flags can be present.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varLongWord`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
