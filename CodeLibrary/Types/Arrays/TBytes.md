---
title: TBytes
description: Stores a zero-based managed sequence of raw 8-bit values for binary Velox data boundaries.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, array, bytes, binary, buffer]
---

```Delphi
TBytes = array of Byte
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TBytes;
begin
  // TBytes stores a zero-based managed sequence of raw 8-bit values for binary Velox data boundaries.
  SetLength(Data, 4);
  Data[0] := $56; // V
  Data[1] := $58; // X
  Data[2] := 1;   // version
  Data[3] := 0;   // flags
  Value := Length(Data);
end;
```

### Usage

`TBytes` stores a zero-based managed sequence of raw 8-bit values for binary Velox data boundaries.

#### Binary and text boundaries

`TBytes` has no character encoding. The bytes `$56,$58` happen to be ASCII/UTF-8 for `VX`, but arbitrary buffers may contain zero bytes or invalid text sequences. Choose the conversion by contract:

- Use [`Base64EncodeBytes`](../../Functions/EncryptionHashEncode/Base64EncodeBytes.md) and [`Base64DecodeBytes`](../../Functions/EncryptionHashEncode/Base64DecodeBytes.md) for text-only interchange.
- Use [`LoadFileToBytes`](../../Functions/File/LoadFileToBytes.md) and [`SaveBytesToFile`](../../Functions/File/SaveBytesToFile.md) for whole-file binary transfer, after applying path and size controls.
- Use [`BytesToStream`](../../Functions/Conversion/BytesToStream.md) and [`StreamToBytes`](../../Functions/Conversion/StreamToBytes.md) when an API requires a memory stream.
- Compression helpers return or consume compressed bytes; compressed output must not be interpreted as text.

The `RawContent` surface of an API request also uses `TBytes`. Treat it as the exact payload and obtain content type/encoding from the protocol rather than guessing from the bytes.

#### Aliasing, lifetime and limits

After assigning one `TBytes` variable to another, changing an element through either variable can change the value seen through the other. Resizing can separate them, but a same-length `SetLength` does not create a copy. When an independent buffer is required, allocate a separate destination and copy the elements.

Memory use is proportional to the requested byte count, and several helper functions read complete payloads into memory. Validate file sizes, decoded Base64 sizes and decompression limits before allocating. Velox releases the array automatically after it is no longer used.

### Additional Technical Info

`TBytes` is the dynamic byte-buffer type registered by the modified Velox Scripting compiler. Each element is an unsigned [`Byte`](../DataTypes/Byte.md) in the range 0..255. Array positions are zero-based.

**Related Code Library entries**

- [Byte](../DataTypes/Byte.md) - element range and conversion rules.
- [Arrays](../Arrays.md) - shared dynamic-array behavior and interchange guidance.

### Additional AI Info

For a real script declaration that uses `TBytes`, start with [GZipCompress](../../Functions/Compression/GZipCompress.md), [ZLibCompress](../../Functions/Compression/ZLibCompress.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
