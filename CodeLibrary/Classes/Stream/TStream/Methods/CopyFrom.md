---
title: CopyFrom
description: Copies bytes from a borrowed source using an explicitly sized buffer, with rewind-on-nonpositive Count and partial-output failure semantics.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, stream, copy, buffer, position, partial-write]
---

```Delphi
function CopyFrom(Source: TStream; Count: Int64; BufferSize: Integer): Int64;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Copied: Int64;
  SampleSource: TStream;
  Dest: TStream;
begin
  // Copies bytes from a borrowed source using an explicitly sized buffer, with rewind-on-nonpositive Count and partial-output failure semantics.
  SampleSource := TMemoryStream.Create;
  try
    Dest := TMemoryStream.Create;
    try
      if (SampleSource = nil) or (Dest = nil) then Exit;

      Copied := Dest.CopyFrom(SampleSource, 0, 65536);
      Log('Copied bytes: ' + IntToStr(Copied));
    finally
      Dest.Free;
    end;
  finally
    SampleSource.Free;
  end;
end;
```

### Usage

`CopyFrom` copies bytes from a borrowed source using an explicitly sized buffer, with rewind-on-nonpositive Count and partial-output failure semantics.

### Additional Technical Info

`CopyFrom` reads from borrowed `Source` and writes into the receiving stream at its current [`Position`](../Properties/Position.md). It returns bytes copied. Neither stream is freed.

`BufferSize` must be greater than zero; otherwise `ERangeError` is raised before copying. It controls temporary memory/chunk size, not the amount copied.

#### Count behavior in the installed runtime

| Count | Behavior |
|---|---|
| `> 0` | Copy exactly Count bytes from the source's current Position. |
| `= 0` | Set source Position to 0, obtain source Size and copy the whole source. |
| `< 0` | Also set source Position to 0 and replace Count with source Size; if that Size is negative/unknown, read chunks until Read returns 0. |

The destination Position is never reset automatically. In whole-source mode only the source is rewound. A positive Count larger than remaining input calls [`ReadBuffer`](ReadBuffer.md) and raises after any earlier chunks were already written.

Writes use [`WriteBuffer`](WriteBuffer.md), so a destination short write is retried and then raises if progress stops. Copying is not transactional: on any read/write exception, both cursors and destination Size/content can already be partially advanced.

Source and destination should be distinct. Passing the same stream shares one cursor and can overwrite, extend or otherwise corrupt content rather than create a snapshot. Also do not concurrently use either stream during the copy.

### Additional AI Info

Resolve `CopyFrom` on `TStream` before selecting the arguments and return type. The Code Library also has `CopyFrom` on `TJSONValue`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
