---
title: "ZLibDecompressString"
description: "ZLibDecompressString expands zlib-wrapped bytes and decodes the result as a Velox UTF-16LE Unicode string."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - compression
  - zlib
  - unicode
---

```Delphi
Function ZLibDecompressString( const Data : TBytes) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Compressed: TBytes;
begin
  // ZLibDecompressString expands zlib-wrapped bytes and decodes the result as a Velox UTF-16LE Unicode string.
  Compressed := ZLibCompressString('Fictional order 1001');
  Value := ZLibDecompressString(Compressed);
end;
```

### Usage

`ZLibDecompressString` expands zlib-wrapped bytes and decodes the result as a Velox UTF-16LE Unicode string.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Data` | `TBytes`, `const` | Complete zlib stream whose expanded payload is expected to be UTF-16LE text. |

**Behaviour**

Data produced by `ZLibCompressString` is encoded as UTF-16LE without a BOM and is intended to round-trip. Data produced by another system must use exactly that encoding after zlib expansion. A successful zlib checksum does not prove that the payload is valid or intended text.

**Errors**

No partial string is returned.

**Usage notes**

Prefer [`ZLibDecompress`](ZLibDecompress.md) when the protocol specifies an encoding such as UTF-8. Decode the returned bytes using that encoding instead of assuming the UTF-16LE format used by this function.

### Additional Technical Info

`ZLibDecompressString` expands a zlib-wrapped byte array and decodes the result through `TEncoding.Unicode`. It is the intended inverse of [`ZLibCompressString`](ZLibCompressString.md), not a general-purpose compressed-text detector.

**Edge cases and quirks**

- Empty compressed input raises `EZDecompressionError`; a valid zlib stream representing an empty string returns `''` subject to the underlying empty-array decoding implementation.
- Gzip, ZIP and raw deflate data are wrapper mismatches.
- Expanded output is not capped. During decoding, the compressed bytes, expanded bytes and managed Unicode string can coexist.
- The decoder does not negotiate UTF-8, inspect a content type or normalise Unicode. Use the byte function for any other encoding.
- Malformed or odd-length UTF-16 payloads are outside the matching-pair contract; do not use decoder output as a validity check for arbitrary binary data.

**Related entries**

- [`ZLibCompressString`](ZLibCompressString.md) creates the matching zlib/UTF-16LE payload.
- [`ZLibDecompress`](ZLibDecompress.md) returns bytes without interpreting text.
- [`GZipDecompressString`](GZipDecompressString.md) applies the same text decoding after custom gzip expansion.

### Additional AI Info

When choosing a companion entry for `ZLibDecompressString`, consider [ZLibDecompress](ZLibDecompress.md) — expands a zlib-wrapped byte array into its original bytes.

Prefer [`ZLibDecompress`](ZLibDecompress.md) when the protocol specifies an encoding such as UTF-8. Decode the returned bytes using that encoding instead of assuming the UTF-16LE format used by this function.

<small>Created 2026-07-15</small>
