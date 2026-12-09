---
title: ReadBuffer
description: Repeats raw reads until Count bytes fill a preallocated String buffer or raises after any partial transfer already performed.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, read-buffer, exact-read, string-buffer, exception]
---

```Delphi
procedure ReadBuffer(var Buffer: string; Count: LongInt);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: String;
  SampleStream: TStream;
  HeaderBytes: LongInt;
begin
  // ReadBuffer repeats raw reads until Count bytes fill a preallocated String buffer or raises after any partial transfer already performed.
  SampleStream := TStringStream.Create('Order-1042 payload');
  try
    SampleStream.Position := 0;
    HeaderBytes := 4;
    if (SampleStream = nil) or (HeaderBytes < 0) then Exit;

    SetLength(Buffer, HeaderBytes);
    SampleStream.ReadBuffer(Buffer, HeaderBytes);
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

`ReadBuffer` repeats raw reads until Count bytes fill a preallocated String buffer or raises after any partial transfer already performed.

### Additional Technical Info

Pass a writable string variable. Allocate it with `SetLength` before reading. The count is in bytes. A Unicode string character occupies two bytes. A negative count or a count larger than the allocated byte capacity raises an error before the stream moves. Zero transfers no bytes.

The call requires the full count. If the stream stops partway through the transfer, handle the error and check the stream position before retrying.

### Additional AI Info

Generate `TStream.ReadBuffer` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
