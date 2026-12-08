---
title: "LoadFileToStringASCII"
description: "LoadFileToStringASCII reads an entire file as text using Velox's seven-bit ASCII encoding."
sidebar_position: 29
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - files
  - text
  - ascii
---

```Delphi
Function LoadFileToStringASCII( const aFileName : string) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // LoadFileToStringASCII reads an entire file as text using Velox's seven-bit ASCII encoding.
  Value := LoadFileToStringASCII('C:\Fictional\Inbound\edi-control.txt');
end;
```

### Usage

`LoadFileToStringASCII` reads an entire file as text using Velox's seven-bit ASCII encoding.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aFileName` | `string`, `const` | Path of the file whose bytes are contractually ASCII. |

**Returns**

The decoded string, or an empty string for a stable empty file.

**Errors**

No partial string is returned.

**Usage notes**

ASCII is appropriate for deliberately restricted protocol elements and control files. Choose [`LoadFileToStringUTF8`](LoadFileToStringUTF8.md) when general Unicode text is allowed.

### Additional Technical Info

`LoadFileToStringASCII` reads a complete file through seven-bit ASCII decoder. Use it only when the file contract restricts content to ASCII bytes; it is not a generic single-byte or UTF-8 loader.

**Edge cases and quirks**

- Bytes `0`-`127` have portable ASCII meanings. High bytes are outside the declared contract and follow the current OS/RTL conversion or failure path.
- UTF-8 and UTF-16 BOMs are decoded as ordinary non-ASCII input rather than removed.
- Embedded zero bytes become U+0000 characters in the result.
- The helper narrows file size to signed `LongInt`, ignores a short single-read count and allows concurrent writing to the open file.
- The no-suffix [`LoadFileToString`](LoadFileToString.md) currently uses this same ASCII encoding only when no supported BOM is found; this explicit entry never performs the initial BOM check.

**Side effects**

Opens and reads the file without deliberately altering it.

**Related entries**

- [`SaveStringToFileASCII`](SaveStringToFileASCII.md) performs the corresponding ASCII encoding.
- [`LoadFileToStringUTF8`](LoadFileToStringUTF8.md) decodes UTF-8.
- [`LoadFileToBytes`](LoadFileToBytes.md) returns uninterpreted bytes.

### Additional AI Info

Choose this reader by the byte encoding of the input. Check whether the first decoded character is part of the data, particularly when matching an exact header or identifier at the start of the file.

<small>Created 2026-07-15</small>
