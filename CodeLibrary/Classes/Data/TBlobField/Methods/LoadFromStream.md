---
title: LoadFromStream
description: Rewinds a caller-owned source stream and replaces the current record's BLOB with its complete contents.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, blob, stream, destructive]
---

```Delphi
procedure LoadFromStream(Stream: TStream);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Blob: TBlobField;
  Source: TMemoryStream;
begin
  Source := TMemoryStream.Create;
  try
    StringToStreamUTF8('Fictional payload', Source);
    DATA_Self.Edit;
    Blob := TBlobField(DATA_Self.FieldByName('Payload'));
    Blob.LoadFromStream(Source);
    Value := Source.Position;  // Equal to Source.Size after success.
  finally
    Source.Free;
  end;
end;
```

### Usage

`LoadFromStream` rewinds a caller-owned source stream and replaces the current record's BLOB with its complete contents.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `Stream` | `TStream` | Existing readable, seekable caller-owned source. It must support Position and Size. The method does not free or restore it. |

**Errors**

Dataset state, read-only field, invalid record, nil object, seek, size, allocation, read and write failures can raise. After `bmWrite` construction there is no restoration of the prior BLOB, and partial data can remain. Dataset-specific stream finalisation can handle or route its own commit error through the host exception callback.

**Usage notes**

If only a source suffix should be loaded, copy that suffix into a separate stream first; setting Position alone is ineffective because this method rewinds it. Keep the source alive until the call returns and use the normal dataset cancel/post/apply sequence.

### Additional Technical Info

`LoadFromStream` rewinds a caller-owned source to zero and replaces the BLOB buffer for the current dataset record with the stream's complete contents. The incoming source position is ignored.

`TBlobField.LoadFromStream` creates a BLOB stream from the owning dataset in `bmWrite` mode, calls `TStream.CopyFrom(Stream, 0)`, then frees the internal stream.

The installed `CopyFrom` implementation treats Count zero as a whole-source request: it assigns source Position zero, reads source Size, allocates a buffer of up to 1 MiB and performs exact buffered reads and writes. This matches public contract.

On the common client-dataset path, `bmWrite` requires edit, insert or new-value state and truncates the old BLOB immediately.

**Edge cases and quirks**

- The method copies from offset zero, not from the source's incoming Position. Successful completion normally leaves the source at Size.
- A nil, non-seekable, size-less or unreadable source fails after the destination BLOB stream may already have truncated the old value.
- A zero-size source performs no Write call. The common client dataset can consequently store null rather than a distinct non-null empty BLOB.
- The method neither validates a file format nor decodes text. The bytes are copied unchanged.

**Side effects**

Mutates the source Position, replaces the current record's BLOB buffer and marks dataset state according to the owner. It does not free the source, post the record or commit external storage.

**Related entries**

- [`LoadFromFile`](LoadFromFile.md) opens a file and delegates to this method.
- [`SaveToStream`](SaveToStream.md) copies the current BLOB into a caller-owned destination stream.

### Additional AI Info

Generate `TBlobField.LoadFromStream` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `LoadFromStream` on `TIdAttachment`, `TIdMessage`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
