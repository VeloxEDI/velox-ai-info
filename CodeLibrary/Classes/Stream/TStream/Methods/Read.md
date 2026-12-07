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
function Read(Buffer: string; Count: LongInt): LongInt;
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

`Read` attempts to transfer up to `Count` bytes from the current stream cursor into the backing memory of `Buffer`. It returns the actual byte count, advances [`Position`](../Properties/Position.md) by that amount, and commonly returns `0` at end-of-stream.

#### Critical String-buffer adapter

This remains raw byte I/O:

- Count is bytes, not characters.
- Read does not call SetLength or decode text.
- Buffer must be a writable variable with enough allocated backing memory before the call.
- Only the first returned byte count is valid; the rest retains its previous allocation content.
- Embedded zero and invalid text code units are possible, so ordinary String operations are not reliable binary processing.

Allocating at least Count String characters, as in the example, provides at least Count backing bytes on the current Unicode host, but it does not turn the bytes into text. Use the Code Library's encoding-specific stream conversion functions when text is the goal.

Read is the partial-count API. It does not raise merely because fewer than Count bytes remain. Use [`ReadBuffer`](ReadBuffer.md) when the protocol requires an exact fixed byte count. A descendant can still raise for invalid access, I/O errors, a negative count or an unusable buffer.

The receiving stream is borrowed and not freed. Concurrent reads/writes on the same cursor are unsafe. On an exception, some bytes and cursor movement may already have occurred depending on the descendant.

### Additional AI Info

Resolve `Read` on `TStream` before selecting the arguments and return type. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
