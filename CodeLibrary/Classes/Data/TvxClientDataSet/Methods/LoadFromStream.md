---
title: LoadFromStream
description: Replaces a Velox client dataset from the packet bytes remaining at a caller-owned stream's current position.
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, client-dataset, packet, stream, load]
---

```Delphi
procedure LoadFromStream(Stream: TStream)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Packet: TMemoryStream;
begin
  Packet := TMemoryStream.Create;
  try
    DATA1.SaveToStream(Packet, dfBinary);
    Packet.Position := 0;  // Loading starts here; it does not rewind itself.
    DATA2.LoadFromStream(Packet);
    Value := DATA2.RecordCount;
  finally
    Packet.Free;
  end;
end;
```

### Usage

`LoadFromStream` replaces a Velox client dataset from the packet bytes remaining at a caller-owned stream's current position.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Stream` | `TStream` | Existing readable, seekable caller-owned stream containing a complete packet from its current Position onward. The method reads Size and Position, advances Position, and neither frees nor restores the stream. |

**Dataset effects**

The close/open cycle can post or validate a pending edit and invokes normal dataset lifecycle events. A successful replacement recreates fields and cursor state; retained field references, bookmarks and record positions are invalid. It does not apply updates or commit any external database.

**Errors and partial reads**

A nil, non-seekable, size-less or unreadable stream; pending-edit validation; allocation; packet decoding; field creation; dataset events; or MIDAS errors can raise. The complete-packet allocation makes untrusted declared stream sizes a memory-exhaustion risk.

Because Velox uses `Read` rather than `ReadBuffer` and ignores its result, a stream dataset that returns fewer bytes without raising is treated as if the packet were complete.

The Int64 remaining byte count is stored in an `Integer`; packets larger than `MaxInt` are unsupported and may fail or be mis-sized according to the compiled range-checking behaviour.

### Additional Technical Info

`LoadFromStream` closes the dataset and replaces it with a MIDAS client-dataset packet read from the caller's current stream position through its size. It accepts packets produced in binary, XML or UTF-8 XML representation.

**Stream-position behaviour**

- Position zero loads the whole stream.
- A positive Position intentionally skips a prefix and treats every remaining byte as the packet.
- Position equal to Size supplies no new packet.
- A reused stream must be positioned deliberately. `SaveToStream` leaves Position at the end, so directly loading that same stream without rewinding triggers the empty-source quirk.

Successful reading advances Position by the number of bytes the stream reports as read. The method does not restore it on success or failure.

**Replacement and empty-source quirk**

Closing an active standalone client dataset normally serialises its current content into an internal saved packet before releasing its fields and cursor. `ReadDataPacket` clears that saved packet only when the new remaining size is greater than zero.

Consequently, a zero-length stream or a stream positioned at its end can cause `Open` to reopen the old saved packet. This method is not a way to empty the dataset. Use `EmptyDataSet` or `DeleteAll` when the intent is to remove records.

A nonempty source clears the saved packet before reading. A corrupt or short source can therefore replace the recoverable old packet and leave the dataset inactive when `Open` fails.

**Related entries**

- [`LoadFromFile`](LoadFromFile.md) creates a read-only file stream and delegates here.
- [`SaveToStream`](SaveToStream.md) produces a compatible packet at a destination's current position.
- [`EmptyDataSet`](EmptyDataSet.md) is the explicit local bulk-reset operation.

### Additional AI Info

Use `DATA2.LoadFromStream` with the `TvxClientDataSet` receiver illustrated here. The example accesses it through [DATA2](../../../../Variables/Data/DATA2.md).

<small>Created 2026-07-15</small>
