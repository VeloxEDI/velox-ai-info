---
title: Seek
description: Moves a concrete stream's cursor using a 64-bit byte offset and the three legacy Word origin constants, returning the new position.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, seek, position, offset, cursor]
---

```Delphi
function Seek(Offset: Int64; Origin: Word): Int64;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  NewPosition: Int64;
  SampleStream: TStream;
begin
  // Seek moves a stream's cursor using a 64-bit byte offset and the three legacy Word origin constants, returning the new position.
  SampleStream := TStringStream.Create('Order-1042 payload');
  try
    SampleStream.Position := 0;
    if SampleStream = nil then Exit;

    NewPosition := SampleStream.Seek(-4, soFromEnd);
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

`Seek` moves a stream's cursor using a 64-bit byte offset and the three legacy Word origin constants, returning the new position.

### Additional Technical Info

`Seek` moves the byte cursor and returns its new absolute position. Velox exposes the legacy Word origin values:

| Origin | Value | Calculation |
|---|---:|---|
| [`soFromBeginning`](../../../../Constants/Stream/soFromBeginning.md) | 0 | new position = Offset |
| [`soFromCurrent`](../../../../Constants/Stream/soFromCurrent.md) | 1 | new position = current Position + Offset |
| [`soFromEnd`](../../../../Constants/Stream/soFromEnd.md) | 2 | new position = Size + Offset |

Offsets and the return value are Int64 even though Velox's [`Position`](../Properties/Position.md) property is narrowed to LongInt. Seek is therefore the method-level route for large offsets, but later Position property access can still truncate or raise.

Actual support and bounds belong to the descendant. File and memory streams are seekable. Other streams can reject seeking. Seeking beyond the end may be allowed without immediately growing the stream; a later write can create a gap whose contents/physical representation are descendant-specific. Negative absolute positions are invalid for normal file/memory use and can raise or cause later operations to fail.

Seek changes shared mutable state and performs no synchronization. Do not move a stream cursor while another consumer is reading/writing it. A failed seek does not carry a general rollback guarantee.

Assigning Position calls Seek from the beginning; reading Size can itself seek on descendants that use TStream's default implementation.

### Additional AI Info

Resolve `Seek` on `TStream` before selecting the arguments and return type. Use [Int64](../../../../Types/DataTypes/Int64.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
