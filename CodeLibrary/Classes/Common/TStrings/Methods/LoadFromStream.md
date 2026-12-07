---
title: LoadFromStream
description: Replaces the list with decoded lines read from the source stream's current position through its reported size.
sidebar_position: 18
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, loadfromstream, encoding, position]
---

```Delphi
procedure LoadFromStream(Stream: TStream);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TStream;
  Items: TStringList;
begin
  // Replaces the list with decoded lines read from the source stream's current position through its reported size.
  SampleSource := TMemoryStream.Create;
  try
    SampleSource.Size := 16;
    SampleSource.Position := 0;
    Items := TStringList.Create;
    try
      Items.Add('Ready');
      SampleSource.Position := 0;
      Items.LoadFromStream(SampleSource);
    finally
      Items.Free;
    end;
  finally
    SampleSource.Free;
  end;
end;
```

### Usage

`LoadFromStream` replaces the list with decoded lines read from the source stream's current position through its reported size.

- Set `Position` explicitly and use a stable, seekable stream whose `Size` is accurate.
- Do not pass nil, a stream positioned beyond its size, or a source changing concurrently.
- Loading is not transactional and can leave partial/new content after exceptions.

### Additional Technical Info

`LoadFromStream` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The caller owns the source stream and controls its starting position.

For native line breaks and remaining size at least `$15000000` (336 MiB), it uses `TStreamReader` with automatic BOM detection and adds lines incrementally. Otherwise it allocates a byte array for the reported remaining size, performs one `Read`, detects encoding and replaces text.

The ordinary branch ignores the actual byte count returned by `Read`; a short-reading, concurrently changing or nonstandard stream can leave zero-filled/unread tail bytes in the decode buffer.

#### Related members

[`LoadFromFile`](LoadFromFile.md) supplies a shared-read file stream. [`Text`](../Properties/Text.md) describes line splitting. [`SaveToStream`](SaveToStream.md) writes at a destination's current position.

### Additional AI Info

Generate `TStrings.LoadFromStream` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `LoadFromStream` on `TBlobField`, `TIdAttachment`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
