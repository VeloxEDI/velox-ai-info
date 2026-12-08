---
title: "UInt64ToStr"
description: "Formats an unsigned 64-bit integer as locale-independent decimal text."
sidebar_position: 41
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - integer
  - uint64
  - formatting
---

```Delphi
function UInt64ToStr(I: UInt64): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Number: UInt64;
begin
  Number := StrToUInt64('4294967296');
  Value := UInt64ToStr(Number);  // '4294967296'
end;
```

### Usage

`UInt64ToStr` formats an unsigned 64-bit integer as locale-independent decimal text.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `I` | `UInt64` | Value in `0..18446744073709551615` to format. |

**Returns**

Only the ASCII decimal digits required to represent `I`. The result has no sign, leading padding, grouping separator or locale-specific character.

**Errors**

Every `UInt64` has a decimal representation.

**Usage notes**

Use this explicit name when the 64-bit width is important to the reader. The result is suitable for stable numeric interchange, provided the receiving system also supports the full unsigned range.

### Additional Technical Info

`UInt64ToStr` returns the base-10 text for an unsigned 64-bit integer. It is an explicit Velox Scripting 64-bit alias and produces the same output as [`UIntToStr`](UIntToStr.md) in the current Velox build.

Velox Scripting declares this function only when 64-bit integer support is enabled.

**Edge cases and quirks**

- Zero returns `0`.
- The maximum `UInt64` returns `18446744073709551615`; it is not reinterpreted as signed `-1`.
- Output is decimal only. There is no overload for width, base, grouping or a positive sign.
They remain separate script identifiers.
- A Velox Scripting build without 64-bit support would omit `UInt64ToStr`; that is not the reviewed Velox configuration.
That dialect name does not change the `UInt64` terminal.

**Related entries**

- [`UIntToStr`](UIntToStr.md) is output-equivalent in the current build.
- [`StrToUInt64`](StrToUInt64.md) parses unsigned decimal or hexadecimal text.
- [`Int64ToStr`](Int64ToStr.md) formats signed 64-bit values.

### Additional AI Info

When choosing a companion entry for `UInt64ToStr`, consider [UIntToStr](UIntToStr.md) — formats the script's unsigned integer value as locale-independent decimal text.

Use this explicit name when the 64-bit width is important to the reader. The result is suitable for stable numeric interchange, provided the receiving system also supports the full unsigned range.

<small>Created 2026-07-15</small>
