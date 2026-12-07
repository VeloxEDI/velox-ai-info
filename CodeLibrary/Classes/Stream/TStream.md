---
title: TStream
description: Provides the common read, write, copy and positioning operations used by Velox streams.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, bytes, cursor, abstract, buffer]
---

```Delphi
TStream = class(TObject)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleStream: TStream;
begin
  // Use the common read, write, copy and positioning operations used by Velox streams.
  SampleStream := TStringStream.Create('Order-1042 payload');
  try
    SampleStream.Position := 0;
    if SampleStream = nil then Exit;

    SampleStream.Position := 0;
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

`TStream` provides the common read, write, copy and positioning operations used by Velox streams. Do not create `TStream` itself; create a supported stream class such as `TMemoryStream`, `TFileStream` or `TStringStream`, or use a stream supplied by another Velox item.

`Read` and `Write` transfer bytes at the current `Position` and advance it. `Seek` moves the position, `Size` reports the available length where supported, and `CopyFrom` transfers data between streams. A stream can be read-only, write-only or unable to seek, so use only the operations supported by the stream you receive.

Velox exposes `Read`, `Write`, `ReadBuffer` and `WriteBuffer` with a `string` buffer but treats `Count` as a byte count; these calls do not perform text encoding. Size the string before reading, never pass a count larger than its available bytes, and prefer encoding helpers for text. `Position` and `Size` are limited to signed 32-bit values in scripts; use `Seek` for positions outside that range.

### Additional Technical Info

`TStream` is the abstract base contract for sequential and random-access byte storage. Do not construct TStream directly. Use a concrete descendant such as [`TMemoryStream`](TMemoryStream.md), [`TFileStream`](TFileStream.md), [`TStringStream`](TStringStream.md), or a stream returned/owned by another Velox API.

Every stream has one mutable cursor. [`Read`](TStream/Methods/Read.md) and [`Write`](TStream/Methods/Write.md) transfer bytes at that cursor and advance it. [`Seek`](TStream/Methods/Seek.md) and [`Position`](TStream/Properties/Position.md) move it. [`Size`](TStream/Properties/Size.md) represents logical length where supported. Capability, error and concurrency behavior comes from the actual descendant.

#### Velox scripting adapter differences

It declares Read, Write, ReadBuffer and WriteBuffer with a `string` buffer while preserving byte counts. These operations do not encode/decode text and do not resize the String. Allocate enough storage before a read and ensure Count never exceeds the available backing bytes for either direction. Prefer conversion helpers for text and [`CopyFrom`](TStream/Methods/CopyFrom.md) for stream-to-stream transfer.

Native Velox Position and Size are Int64. Velox registers them as signed 32-bit LongInt and copies through LongInt runtime helpers, while Seek and CopyFrom expose Int64. Property access is therefore unsafe for sizes/positions outside the LongInt range and can truncate or raise depending on runtime checks.

The runtime importer uses TMemoryStream's Read/Write/Seek virtual slots to bind the abstract methods, so calls dispatch to the actual descendant. Presence in the API does not mean an operation is supported: read-only, write-only, forward-only or non-sized descendants can return short counts or raise.

A stream created explicitly by the script is normally script-owned and must be freed.

### Additional AI Info

To find where a script receives or passes a `TStream` value, check the declarations for [StreamToHex](../../Functions/Conversion/StreamToHex.md), [MD5HashStream](../../Functions/EncryptionHashEncode/MD5HashStream.md).

<small>Created 2026-07-15</small>
