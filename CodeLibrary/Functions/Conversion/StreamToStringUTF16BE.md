---
title: "StreamToStringUTF16BE"
description: "Reads an entire stream from the beginning and decodes it as big-endian UTF-16."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - stream
  - utf-16be
  - big endian
---

```Delphi
function StreamToStringUTF16BE(M : TStream) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
begin
  // StreamToStringUTF16BE reads an entire stream from the beginning and decodes it as big-endian UTF-16.
  Buffer := TMemoryStream.Create;
  try
    StringToStreamUTF16BE('AB', Buffer);
    Value := StreamToStringUTF16BE(Buffer);
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`StreamToStringUTF16BE` reads an entire stream from the beginning and decodes it as big-endian UTF-16.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `M` | `TStream` | Existing readable, seekable caller-owned stream. The function resets its position. |

**Returns**

The decoded Velox string, or an empty string for empty input.

**Errors**

Odd length and malformed surrogate structure are not rejected by this installed decoder.

**Usage notes**

Big-endian UTF-16 is less common on Windows. Confirm the wire contract explicitly; do not select it solely because a payload contains a BOM.

### Additional Technical Info

`StreamToStringUTF16BE` interprets the complete stream as big-endian UTF-16 code units. It does not negotiate byte order or strip a preamble.

The installed `TBigEndianUnicodeEncoding` inherits the UTF-16 character-count calculation and combines each pair of bytes in big-endian order into one `WideChar` code unit.

**Edge cases and quirks**

- A leading `FE FF` BOM becomes U+FEFF in the result; explicit decoding does not remove it.
- An odd trailing byte is silently ignored because the inherited character count is `ByteCount div 2`.
- Surrogate pairs are not validated. The decoder copies code units, including unpaired surrogates.
- Little-endian input is byte-swapped into different characters rather than auto-detected.
- The shared helper rewinds the stream, ignores a short-read count and supports only a signed-`LongInt` byte count safely.

**Side effects**

Changes `M.Position`; no content or ownership change.

**Related entries**

- [`StringToStreamUTF16BE`](StringToStreamUTF16BE.md) writes BOM-free UTF-16BE.
- [`StreamToStringUTF16`](StreamToStringUTF16.md) selects little-endian UTF-16.
- [`StreamToString`](StreamToString.md) detects and consumes supported BOMs.

### Additional AI Info

Identify the input encoding and the portion of the stream this call reads. Check the first decoded character when the input can start with a byte-order mark. Use the corresponding explicit encoding entry when the sender specifies one.

<small>Created 2026-07-15</small>
