---
title: Write
description: Writes up to Count raw bytes from String backing memory and reports the actual partial count without text encoding or truncation guarantees.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, write, string-buffer, bytes, partial-write]
---

```Delphi
function Write(Buffer: string; Count: LongInt): LongInt;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  BytesWritten: LongInt;
  SampleStream: TStream;
  RawBuffer: String;
  ByteCount: LongInt;
begin
  // Writes up to Count raw bytes from String backing memory and reports the actual partial count without text encoding or truncation guarantees.
  SampleStream := TMemoryStream.Create;
  try
    RawBuffer := 'ABCD';
    ByteCount := 4;
    if (SampleStream = nil) or (ByteCount < 0) then Exit;

    // RawBuffer must already contain at least ByteCount backing bytes.
    BytesWritten := SampleStream.Write(RawBuffer, ByteCount);
    Log('Bytes written: ' + IntToStr(BytesWritten));
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

Writes up to `Count` raw bytes from a `String` variable and returns the number actually written. It performs no text encoding and a short write is possible, so compare the result with `Count` when completeness matters.

### Additional Technical Info

Pass a string containing the bytes to write. The count is in bytes. A Unicode string character occupies two bytes. A negative count or a count larger than the allocated byte capacity raises an error before the stream moves. Zero transfers no bytes.

Use the returned count to find how many bytes were transferred. A short transfer advances the stream by that many bytes.

### Additional AI Info

Resolve `Write` on `TStream` before selecting the arguments and return type. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
