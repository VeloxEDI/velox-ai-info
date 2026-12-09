---
title: WriteBuffer
description: Repeats raw writes until Count String-backed bytes are stored or raises after any partial destination mutation already performed.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, write-buffer, exact-write, string-buffer, exception]
---

```Delphi
procedure WriteBuffer(Buffer: string; Count: LongInt);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleStream: TStream;
  RawBuffer: String;
  ByteCount: LongInt;
begin
  // Repeats raw writes until Count String-backed bytes are stored or raises after any partial destination mutation already performed.
  SampleStream := TMemoryStream.Create;
  try
    RawBuffer := 'ABCD';
    ByteCount := 4;
    if (SampleStream = nil) or (ByteCount < 0) then Exit;

    // RawBuffer must already contain at least ByteCount backing bytes.
    SampleStream.WriteBuffer(RawBuffer, ByteCount);
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

`WriteBuffer` repeats raw writes until Count String-backed bytes are stored or raises after any partial destination mutation already performed.

### Additional Technical Info

Pass a string containing the bytes to write. The count is in bytes. A Unicode string character occupies two bytes. A negative count or a count larger than the allocated byte capacity raises an error before the stream moves. Zero transfers no bytes.

The call requires the full count. If the stream stops partway through the transfer, handle the error and check the stream position before retrying.

### Additional AI Info

Generate `TStream.WriteBuffer` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

Use [`Write`](Write.md) when the caller can handle partial progress. Use CopyFrom for stream sources and encoding-specific conversion functions for text. `Count = 0` performs no meaningful transfer; negative counts are invalid.

<small>Created 2026-07-15</small>
