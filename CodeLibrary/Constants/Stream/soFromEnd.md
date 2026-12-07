---
title: soFromEnd
description: Makes TStream.Seek add a signed Int64 offset to Size, commonly using a negative value to reach bytes near the tail.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, stream, seek, end, size]
---

```Delphi
soFromEnd = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleStream: TStream;
begin
  // SoFromEnd makes TStream.Seek add a signed Int64 offset to Size, commonly using a negative value to reach bytes near the tail.
  SampleStream := TStringStream.Create('Order-1042 payload');
  try
    SampleStream.Position := 0;
    Value := SampleStream.Seek(-4, soFromEnd);
  finally
    SampleStream.Free;
  end;
end;
```

### Usage

`soFromEnd` makes TStream.Seek add a signed Int64 offset to Size, commonly using a negative value to reach bytes near the tail.

### Additional Technical Info

`soFromEnd` makes [`TStream.Seek`](../../Classes/Stream/TStream/Methods/Seek.md) calculate `new position = Size + Offset`. Use a negative offset to move before the end, zero to position exactly at the end for append-style writing, or a positive offset to request a position beyond the current end.

Velox registers the legacy `LongInt` value 2 and exposes an Int64 offset/result with a Word origin. Current Velox maps ordinal 2 to typed `soEnd` and dispatches to the concrete stream.

**Important cases**

- `Seek(-N, soFromEnd)` requires `N <= Size` for ordinary streams; otherwise the result would be negative and can fail.
- Seeking to end does not itself append, reserve bytes or lock the end. Another consumer can change Size before the later write.
- Seeking beyond end normally does not change Size immediately. A later write can extend the stream and create a gap whose contents and physical allocation are descendant/filesystem specific.
- This is cursor movement, not a stable tail snapshot. Synchronize externally when Size or content can change concurrently.

The Int64 return reports the resulting absolute position. Keep it rather than round-tripping a large value through Velox's LongInt Position property.

### Additional AI Info

For a seek using `soFromEnd`, record the initial position, the signed offset and the resulting position. The same offset can select a different byte when the origin changes.

<small>Created 2026-07-15</small>
