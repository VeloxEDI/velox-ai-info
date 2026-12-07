---
title: SetSize
description: Reallocates the memory stream to a 32-bit script-supplied byte length, preserving existing bytes and clamping an out-of-range cursor.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, memory, resize, capacity, position]
---

```Delphi
procedure SetSize(NewSize: LongInt);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Buffer: TMemoryStream;
  ByteCount: LongInt;
begin
  // Reallocates the memory stream to a 32-bit script-supplied byte length, preserving existing bytes and clamping an out-of-range cursor.
  Buffer := TMemoryStream.Create;
  try
    Buffer.Size := 16;
    Buffer.Position := 0;
    ByteCount := 4;
    if Buffer = nil then Exit;
    if ByteCount < 0 then Exit;

    Buffer.SetSize(ByteCount);
    Buffer.Position := 0;
  finally
    Buffer.Free;
  end;
end;
```

### Usage

`SetSize` reallocates the memory stream to a 32-bit script-supplied byte length, preserving existing bytes and clamping an out-of-range cursor.

### Additional Technical Info

`SetSize` changes the logical byte length and reallocates the backing capacity. Velox exposes the 32-bit `LongInt` overload even though the native class also has Int64 support. Keep `NewSize` nonnegative and within practical process-memory limits.

Existing bytes up to `min(old Size, NewSize)` are preserved. Shrinking discards the tail. Growing preserves the old prefix but does not promise that newly exposed bytes are zero-filled; write every byte that will be consumed or emitted.

The old Position is preserved when it is at or before the new end. If it lies past a smaller NewSize, the implementation seeks to the new end. Set Position explicitly when the resize is part of a new read/write phase.

An allocation failure raises and may occur after size/capacity work has begun inside the memory manager. Do not request a size directly from untrusted metadata without a maximum. This method is not a reservation-only API: Size immediately becomes NewSize, so unwritten grown bytes are part of the logical stream.

The inherited [`Size`](../../TStream/Properties/Size.md) setter reaches the same native resize path through a 32-bit Velox Scripting helper. Clear differs by explicitly releasing capacity and setting Position/Size to zero.

### Additional AI Info

Generate `TMemoryStream.SetSize` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
