---
title: "GZipDecompressString"
description: "GZipDecompressString expands gzip bytes and decodes the result as a Velox UTF-16LE Unicode string."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compression
  - gzip
  - unicode
---

```Delphi
Function GZipDecompressString( const Data : TBytes) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Compressed: TBytes;
begin
  // GZipDecompressString expands gzip bytes and decodes the result as a Velox UTF-16LE Unicode string.
  Compressed := GZipCompressString('Fictional order 1001');
  Value := GZipDecompressString(Compressed);
end;
```

### Usage

`GZipDecompressString` expands gzip bytes and decodes the result as a Velox UTF-16LE Unicode string.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Data` | `TBytes`, `const` | Complete gzip member whose expanded bytes are expected to be Velox UTF-16LE text. |

**Returns**

The decoded Velox string. Empty input produces an empty byte result in `GZipDecompress` and therefore an empty string.

**Behaviour**

Data created by `GZipCompressString` is intended to round-trip. Gzip data created by common tools usually contains the original file bytes, often UTF-8 or an arbitrary binary format; passing that data here can return incorrect text even when decompression succeeds.

**Errors**

No partial string is returned.

**Usage notes**

For arbitrary gzip payloads call [`GZipDecompress`](GZipDecompress.md) and interpret the returned bytes according to the integration's explicit wire format. Do not infer text encoding from the `.gz` function.

### Additional Technical Info

`GZipDecompressString` expands gzip bytes with Velox's custom decompressor and decodes the expanded payload through `TEncoding.Unicode`. Use it only for gzip data whose payload is UTF-16 little-endian text without a byte-order mark, such as data created by [`GZipCompressString`](GZipCompressString.md).

**Edge cases and quirks**

- The function inherits `GZipDecompress`'s no-progress defect: truncated input can cause repeated buffer growth rather than a prompt decompression exception.
- Expanded size is unlimited and the complete expanded byte array coexists with the resulting managed string.
- Decoding is explicitly UTF-16LE. No byte-order mark is required or removed as an encoding negotiation mechanism.
- Binary payloads, UTF-8 payloads and odd or malformed UTF-16 input are outside the intended contract; decoder behaviour must not be used as binary validation.

**Related entries**

- [`GZipCompressString`](GZipCompressString.md) creates the matching UTF-16LE gzip payload.
- [`GZipDecompress`](GZipDecompress.md) returns bytes without text conversion.
- [`ZLibDecompressString`](ZLibDecompressString.md) applies the same text decoding to zlib-wrapped data.

### Additional AI Info

When choosing a companion entry for `GZipDecompressString`, consider [GZipDecompress](GZipDecompress.md) — expands a gzip byte array through Velox's custom decompressor.

**Result** The decoded Velox string. Empty input produces an empty byte result in `GZipDecompress` and therefore an empty string.

<small>Created 2026-07-15</small>
