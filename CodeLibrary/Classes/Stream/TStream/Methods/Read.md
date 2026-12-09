---
title: Read
description: Reads up to Count raw bytes into preallocated String backing memory and reports short reads or EOF without raising for incompleteness.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, read, string-buffer, bytes, eof]
---

```Delphi
function Read(var Buffer: string; Count: LongInt): LongInt;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: String;
  BytesRead: LongInt;
  SampleStream: TStream;
begin
  // Reads up to Count raw bytes into preallocated String backing memory and reports short reads or EOF without raising for incompleteness.
  SampleStream := TStringStream.Create('Order-1042 payload');
  try
    SampleStream.Position := 0;
    if SampleStream = nil then Exit;

    SetLength(Buffer, 4096); // Allocate before the native raw-buffer call.
    BytesRead := SampleStream.Read(Buffer, 4096);
    Log('Bytes read: ' + IntToStr(BytesRead));
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

Reads up to `Count` raw bytes into a preallocated `String` variable and returns the number actually read. A short read or end of stream is reported by the returned count rather than raised as an error.

### Additional Technical Info

Pass a writable string variable. Allocate it with `SetLength` before reading. The count is in bytes. A Unicode string character occupies two bytes. A negative count or a count larger than the allocated byte capacity raises an error before the stream moves. Zero transfers no bytes.

Use the returned count to find how many bytes were transferred. A short transfer advances the stream by that many bytes.

### Additional AI Info

Resolve `Read` on `TStream` before selecting the arguments and return type. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
