---
title: "StrToUInt64Def"
description: "Parses text as an unsigned 64-bit integer, returning a supplied value on failure."
sidebar_position: 39
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - uint64
  - default
---

```Delphi
function StrToUInt64Def(S: string; def: UInt64): UInt64;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputText: String;
begin
  // Use the text from the incoming record.
  InputText := '-1';
  Value := StrToUInt64Def(InputText, 0);  // 0
end;
```

### Usage

`StrToUInt64Def` parses text as an unsigned 64-bit integer, returning a supplied value on failure.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `S` | `string` | Unsigned decimal or `$`/`0x` hexadecimal text for a `UInt64` destination. |
| `def` | `UInt64` | Value returned for malformed, negative, partial or out-of-range input. |

**Returns**

The parsed value in `0..18446744073709551615`, or `def` when conversion fails.

**Errors**

Ordinary conversion failures return `def`.

**Usage notes**

Use a fallback outside the valid business domain where possible. The type itself has no spare sentinel, so retain a separate validity flag when every `UInt64` value is meaningful.

### Additional Technical Info

`StrToUInt64Def` parses decimal or hexadecimal text into `UInt64` and returns `def` when conversion fails. It accepts the complete unsigned 64-bit range and suppresses the ordinary conversion exception raised by [`StrToUInt64`](StrToUInt64.md).

That routine calls intrinsic `Val` with a `UInt64` destination and substitutes `def` whenever `Val` returns a non-zero error position.

**Edge cases and quirks**

- Negative decimal input is outside the destination range and returns `def`; it is not wrapped modulo 2^64.
- The maximum `UInt64` value is a valid result. A decimal value one greater than the maximum returns `def`.
- Hexadecimal input can use all 64 bits without becoming negative because the destination is unsigned.
- Syntax failure and numeric overflow share the same fallback path, and the original `Val` error position is not exposed.
- A valid value equal to `def` is indistinguishable from failure.
- The function is present because the current Velox Scripting build enables `Int64`/`UInt64` support.

**Related entries**

- [`StrToUInt64`](StrToUInt64.md) raises on the same conversion failures.
- [`StrToInt64Def`](StrToInt64Def.md) parses the signed 64-bit range.
- [`UIntToStr`](UIntToStr.md) formats the current script `UInt64` as decimal text.

### Additional AI Info

Choose a fallback that the destination can distinguish from a valid result. Use [StrToUInt64](StrToUInt64.md) when invalid input should follow the conversion-error path.

<small>Created 2026-07-15</small>
