---
title: "StringToStreamUTF16BE"
description: "Encodes a string as BOM-free big-endian UTF-16 into a supplied stream from position zero."
sidebar_position: 28
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - conversion
  - string
  - stream
  - utf-16be
  - big endian
---

```Delphi
procedure StringToStreamUTF16BE(const aData : string; M : TStream);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
begin
  Buffer := TMemoryStream.Create;
  try
    StringToStreamUTF16BE('AB', Buffer);
    Value := StreamToHex(Buffer);  // '00410042'
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`StringToStreamUTF16BE` encodes a string as BOM-free big-endian UTF-16 into a supplied stream from position zero.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aData` | `string`, `const` | Velox UTF-16 text to encode big-endian. |
| `M` | `TStream` | Existing writable, seekable caller-owned stream. |

**Returns**

No value. Success leaves position zero; retained old tail bytes can make `Size` exceed twice the string length.

**Important usage notes**

- The `FE FF` preamble is not emitted.
- Surrogate pairs are copied as two code units and unpaired surrogates are not rejected.
- Existing bytes beyond the new payload remain; empty input leaves all existing bytes intact.
- Using the little-endian decoder on this output produces byte-swapped characters rather than automatic correction.
- A failed exact write can leave partial mutation and skip the final rewind.

**Usage notes**

Use big-endian only when the integration contract requires it. Clear or resize the stream first for replacement semantics.

### Additional Technical Info

`StringToStreamUTF16BE` writes each Velox UTF-16 code unit in big-endian byte order at offset zero of a supplied stream. It emits no BOM and does not truncate a previous longer payload.

Shared `StringToMemoryStream` rewinds, writes the complete temporary array via non-owning `TBinaryWriter.Write(TBytes)`/`WriteBuffer`, and rewinds after success.

**Side effects**

Overwrites bytes from zero, can extend and repositions the stream; never truncates or frees it.

**Related entries**

- [`StreamToStringUTF16BE`](StreamToStringUTF16BE.md) decodes explicit UTF-16BE.
- [`StringToStreamUTF16`](StringToStreamUTF16.md) writes little-endian UTF-16.
- [`StreamToString`](StreamToString.md) can consume a supported BOM and choose byte order.

### Additional AI Info

When producing bytes, match the receiver’s encoding and byte-order-mark requirement. Use the resulting stream’s position and size when passing it to the next writer.

<small>Created 2026-07-15</small>
