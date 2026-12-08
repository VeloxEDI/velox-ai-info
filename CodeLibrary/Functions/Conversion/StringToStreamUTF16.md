---
title: "StringToStreamUTF16"
description: "Encodes a string as BOM-free little-endian UTF-16 into a supplied stream from position zero."
sidebar_position: 27
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - string
  - stream
  - utf-16
  - little endian
---

```Delphi
procedure StringToStreamUTF16(const aData : string; M : TStream);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
begin
  Buffer := TMemoryStream.Create;
  try
    StringToStreamUTF16('AB', Buffer);
    Value := StreamToHex(Buffer);  // '41004200'
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`StringToStreamUTF16` encodes a string as BOM-free little-endian UTF-16 into a supplied stream from position zero.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aData` | `string`, `const` | Velox UTF-16 text to encode little-endian. |
| `M` | `TStream` | Existing writable, seekable caller-owned stream. |

**Returns**

No value. Success resets position to zero. The stream can remain longer than `Length(aData) * 2` because it is not truncated.

**Errors**

No rollback is provided.

**Usage notes**

Add a BOM separately only when the wire format requires it. Clear or resize the stream first when the call must replace a previous longer payload.

### Additional Technical Info

`StringToStreamUTF16` writes the string's UTF-16 code units in little-endian byte order at stream offset zero. It emits no byte-order mark and does not replace existing content beyond the bytes written.

Installed `TUnicodeEncoding.GetBytes` allocates exactly two bytes per `Char` and copies the UTF-16 code units in native Windows little-endian order.

**Edge cases and quirks**

- The `FF FE` UTF-16LE preamble is not written; `GetBytes` returns payload only.
- Unpaired surrogate code units are copied without validation. This function preserves Velox code units but does not prove well-formed Unicode scalar text.
- Existing bytes beyond the new payload remain. Empty text leaves the stream content unchanged.
- Embedded U+0000 produces two zero bytes and does not terminate the payload.
- A write failure can leave partially replaced bytes and a non-zero position.

**Side effects**

Overwrites from zero, can extend and repositions `M`; never truncates or frees it.

**Related entries**

- [`StreamToStringUTF16`](StreamToStringUTF16.md) decodes explicit UTF-16LE.
- [`StringToStreamUTF16BE`](StringToStreamUTF16BE.md) writes the opposite byte order.
- [`BytesToStream`](BytesToStream.md) clears before writing a prepared byte array.

### Additional AI Info

When producing bytes, match the receiver’s encoding and byte-order-mark requirement. Use the resulting stream’s position and size when passing it to the next writer.

<small>Created 2026-07-15</small>
