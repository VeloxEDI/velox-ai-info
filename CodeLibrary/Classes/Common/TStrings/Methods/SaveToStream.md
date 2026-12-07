---
title: SaveToStream
description: Writes the complete joined list text, optional encoding preamble and encoded bytes at the destination stream's current position.
sidebar_position: 21
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, savetostream, encoding, bom]
---

```Delphi
procedure SaveToStream(Stream: TStream);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  Destination: TStream;
begin
  // Writes the complete joined list text, optional encoding preamble and encoded bytes at the destination stream's current position.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Destination := TMemoryStream.Create;
    try
      Destination.Position := 0;
      Items.SaveToStream(Destination);
    finally
      Destination.Free;
    end;
  finally
    Items.Free;
  end;
end;
```

### Usage

`SaveToStream` writes the complete joined list text, optional encoding preamble and encoded bytes at the destination stream's current position.

- Position and size the destination explicitly before writing.
- Avoid appending a BOM-bearing list representation unless the receiving format explicitly allows it.
- Nil, read-only and short-writing streams raise; already-written preamble/data is not rolled back.

### Additional Technical Info

`SaveToStream` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It does not own, clear, truncate or rewind the destination.

The registered overload uses the encoding retained by a prior load, or `DefaultEncoding` when none exists. It encodes the complete [`Text`](../Properties/Text.md) representation, writes the encoding preamble when `WriteBOM=True`, then calls `WriteBuffer` for all encoded bytes.

Existing trailing bytes remain if the destination is longer and is not separately truncated. A preamble is written even when starting in the middle or appending, so repeated calls can embed multiple BOM sequences.

#### Related members

[`SaveToFile`](SaveToFile.md) creates/truncates a destination file first. [`LoadFromStream`](LoadFromStream.md) detects BOMs and retains encoding.

### Additional AI Info

Generate `TStrings.SaveToStream` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `SaveToStream` on `TBlobField`, `TIdAttachment`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
