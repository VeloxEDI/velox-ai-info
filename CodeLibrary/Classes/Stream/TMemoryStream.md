---
title: TMemoryStream
description: Provides a script-owned resizable in-memory byte stream with cursor-based I/O, full replacement and explicit lifetime rules.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, memory, buffer, bytes, io]
---

```Delphi
TMemoryStream = class(TCustomMemoryStream)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
  SampleSource: TStream;
begin
  // TMemoryStream provides a script-owned resizable in-memory byte stream with cursor-based I/O, full replacement and explicit lifetime rules.
  SampleSource := TMemoryStream.Create;
  try
    SampleSource.Size := 16;
    SampleSource.Position := 0;
    Buffer := TMemoryStream.Create;
    try
      Buffer.CopyFrom(SampleSource, 0, 65536);
      Buffer.Position := 0;
      // Pass Buffer to the next operation while it is still alive.
    finally
      Buffer.Free;
    end;
  finally
    SampleSource.Free;
  end;
end;
```

### Usage

`TMemoryStream` provides a script-owned resizable in-memory byte stream with cursor-based I/O, full replacement and explicit lifetime rules.

### Additional Technical Info

`TMemoryStream` stores bytes in a resizable heap buffer. Its hidden `TCustomMemoryStream` ancestor supplies inherited save operations, while the visible [`TStream`](TStream.md) surface supplies cursor, size, copy and raw byte I/O.

The no-argument constructor is inherited and callable as `TMemoryStream.Create`. A constructed stream is script-owned; release it with `Free` in `finally`. It owns its memory but does not own stream objects passed to [`LoadFromStream`](TMemoryStream/Methods/LoadFromStream.md) or CopyFrom.

#### State model

- Size is the number of logical bytes.
- Position is the next read/write byte offset.
- capacity is internal allocated storage and can exceed Size.
- writes at/after the end grow the stream as needed.
- [`Clear`](TMemoryStream/Methods/Clear.md) releases the allocation and resets Size/Position.

The visible Position and Size properties are registered as 32-bit LongInt even though the native stream uses Int64. Keep script-managed buffers below LongInt limits and check size before allocation. Memory exhaustion, range errors and host process pressure are real failure modes; do not buffer unbounded partner payloads without an external limit.

Raw Read/Write methods expose a Velox Scripting String as byte storage. They do not perform text encoding and do not allocate the String. Prefer higher-level conversion functions for text and CopyFrom for stream-to-stream movement.

Methods mutate the object in place and are not transactional or thread-safe. On an exception, Size, Position and some bytes can already have changed.

### Additional AI Info

To find where a script receives or passes a `TMemoryStream` value, check the declarations for [HexToBin](../../Functions/Conversion/HexToBin.md), [BytesToStream](../../Functions/Conversion/BytesToStream.md).

<small>Created 2026-07-15</small>
