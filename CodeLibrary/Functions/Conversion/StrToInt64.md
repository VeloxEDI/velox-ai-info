---
title: "StrToInt64"
description: "Parses text as a signed 64-bit integer and raises when conversion fails."
sidebar_position: 35
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - int64
  - object-pascal
---

```Delphi
function StrToInt64(S: string): Int64;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := '9000000000';
  // StrToInt64 parses text as a signed 64-bit integer and raises when conversion fails.
  Value := StrToInt64(InputText);
end;
```

### Usage

`StrToInt64` parses text as a signed 64-bit integer and raises when conversion fails.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Signed decimal or hexadecimal integer text. Velox supports `$` and `0x` hexadecimal prefixes; decimal points and thousands separators are invalid. |

**Returns**

An `Int64` in the range `-9223372036854775808..9223372036854775807`.

**Errors**

[`StrToInt64Def`](StrToInt64Def.md) replaces these conversion failures with a fallback.

**Usage notes**

Use decimal text for signed business identifiers unless a hexadecimal bit-pattern contract is explicit. Hexadecimal high-bit behaviour can surprise readers expecting only non-negative magnitude.

### Additional Technical Info

`StrToInt64` converts signed decimal or hexadecimal text to `Int64`. Unlike the 32-bit [`StrToInt`](StrToInt.md), malformed or out-of-range input raises a conversion exception instead of returning a sentinel.

The modified Velox Scripting compiler adds `StrToInt64` only when `PS_NOINT64` is not defined. That routine calls intrinsic `Val` with an `Int64` destination and raises `EConvertError` when `Val` returns a non-zero error position.

**Edge cases and quirks**

- Decimal input is range-checked as a signed 64-bit number. A value immediately outside either bound fails; it is not clamped or wrapped.
- Velox hexadecimal notation can represent the complete 64-bit bit pattern. A high-bit-set 16-digit pattern is interpreted in the signed destination, so `$FFFFFFFFFFFFFFFF` represents `-1`; a seventeenth hexadecimal digit fails.
- The whole token must be valid. Fractional notation, grouping characters and trailing non-space text are rejected.
- Leading sign handling and whitespace follow `Val`. Normalise external input explicitly when a protocol forbids whitespace rather than relying on parser tolerance.
It is a compatibility reference, not the implementation used by Velox.
- This function is conditionally available in Velox Scripting source builds without `PS_NOINT64`; the current Velox build has 64-bit integer support enabled.

**Related entries**

- [`StrToInt64Def`](StrToInt64Def.md) returns a caller-supplied value on conversion failure.
- [`StrToInt`](StrToInt.md) is limited to `LongInt` and returns `-1` on failure.
- [`StrToUInt64`](StrToUInt64.md) parses the full unsigned 64-bit range.

### Additional AI Info

When an input can be malformed, decide how the destination should represent it. [StrToInt64Def](StrToInt64Def.md) lets the script supply a fallback. A fallback that is also a valid result can hide a rejected input.

<small>Created 2026-07-15</small>
