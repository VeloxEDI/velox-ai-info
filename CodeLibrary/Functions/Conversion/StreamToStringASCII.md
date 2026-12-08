---
title: "StreamToStringASCII"
description: "StreamToStringASCII reads an entire stream from the beginning and decodes it with Velox's ASCII encoding."
sidebar_position: 18
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - stream
  - ascii
---

```Delphi
function StreamToStringASCII(M : TStream) : string
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
begin
  // StreamToStringASCII reads an entire stream from the beginning and decodes it with Velox's ASCII encoding.
  Buffer := TMemoryStream.Create;
  try
    StringToStreamASCII('EDI-1001', Buffer);
    Value := StreamToStringASCII(Buffer);
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`StreamToStringASCII` reads an entire stream from the beginning and decodes it with Velox's ASCII encoding.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `M` | `TStream` | Existing readable, seekable caller-owned stream. The function rewinds it. |

**Returns**

The decoded string, or an empty string for an empty stream.

**Errors**

No previous position is restored.

**Usage notes**

ASCII is suitable for deliberately restricted protocols and identifiers. Use UTF-8 when the data can contain general Unicode text.

### Additional Technical Info

`StreamToStringASCII` decodes a complete stream through seven-bit ASCII encoding. Use it only when the byte contract is ASCII; it is not a generic single-byte or UTF-8 decoder.

The helper sets position zero, narrows size to `LongInt`, reads a complete allocated byte array and passes it to the installed encoding's `GetString`.

**Edge cases and quirks**

- Bytes `0`-`127` have the portable ASCII meaning. High bytes are outside the declared contract and follow the current OS/RTL conversion or failure path.
- A UTF-8 or UTF-16 BOM is not detected or removed.
- Embedded zero bytes decode to U+0000 inside the managed string; they do not terminate the read.
- The helper ignores a short `Read` count, rewinds the stream and leaves it after the captured byte count.
- Stream sizes outside signed `LongInt` and concurrent mutation are unsupported.

**Side effects**

Changes `M.Position`; does not change bytes, size or ownership.

**Related entries**

- [`StringToStreamASCII`](StringToStreamASCII.md) performs the corresponding encoding.
- [`StreamToStringUTF8`](StreamToStringUTF8.md) decodes UTF-8.
- [`StreamToString`](StreamToString.md) performs BOM detection with ANSI fallback.

### Additional AI Info

Identify the input encoding and the portion of the stream this call reads. Check the first decoded character when the input can start with a byte-order mark. Use the corresponding explicit encoding entry when the sender specifies one.

<small>Created 2026-07-15</small>
