---
title: varBoolean
description: "varBoolean identifies a Variant Boolean stored with Velox and Automation's 16-bit WordBool representation."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, variant, vartype, boolean, wordbool]
---

```Delphi
varBoolean = 11
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: Variant;
begin
  // VarBoolean identifies a Variant Boolean stored with Velox and Automation's 16-bit WordBool representation.
  SampleValue := Value;
  Value := (VarType(SampleValue) and varTypeMask) = varBoolean;
end;
```

### Usage

`varBoolean` identifies a Variant Boolean stored with Velox and Automation's 16-bit WordBool representation.

### Additional Technical Info

`varBoolean` is the base [`TVarType`](../../Types/DataTypes/TVarType.md) code `$000B` for a Variant Boolean. underlying field is `WordBool`, compatible with Automation `VARIANT_BOOL`: false is zero and canonical true is all bits set (`-1` when interpreted as signed 16-bit).

Script code should use Boolean expressions and conversions rather than reading or depending on that physical bit pattern. In particular, treating the payload as an ordinary integer `1` is not a portable representation test. [`VarType`](../../Functions/Variant/VarType.md) inspects the tag without converting the value.

**Conversion behavior**

- Assigning `True` or `False` to a Variant normally creates this type.
- [`VarAsType`](../../Functions/Variant/VarAsType.md) can request `varBoolean`; supported source text/numbers are converted under Velox Variant rules and invalid values can raise a conversion exception.
- Boolean-to-string output is affected by process-global Boolean conversion settings; use an explicit business format when an integration requires `Y/N`, `1/0` or another contract.
- Null and Empty require separate policy. A type-code test must not be replaced by truthiness.

The code can be combined with [`varArray`](varArray.md) or [`varByRef`](varByRef.md). Mask to test the base type, then handle the flag and lifetime separately.

### Additional AI Info

For a Variant that can carry modifiers, compare its masked base type with `varBoolean`. Check the array or reference flags separately before reading the value. See [varTypeMask](varTypeMask.md).

<small>Created 2026-07-15</small>
