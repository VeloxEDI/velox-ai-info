---
title: LoadFromStream
description: Rewinds a seekable source stream and copies its complete contents into newly prepared concrete attachment storage.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, attachment, load, stream, copy]
---

```Delphi
procedure LoadFromStream(AStream: TStream);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Attachment: TIdAttachment;
  SampleSource: TStream;
begin
  // Rewinds a seekable source stream and copies its complete contents into newly prepared concrete attachment storage.
  // Run in an event with an email message.
  if Email = nil then Exit;
  if Email.MessageParts.Count = 0 then Exit;
  if not (Email.MessageParts.Items[0] is TIdAttachment) then Exit;
  Attachment := TIdAttachment(Email.MessageParts.Items[0]);
  if Attachment = nil then Exit;
  SampleSource := TMemoryStream.Create;
  try
    // Source is borrowed; its current position is ignored.
    Attachment.LoadFromStream(SampleSource);
  finally
    SampleSource.Free;
  end;
end;
```

### Usage

`LoadFromStream` rewinds a seekable source stream and copies its complete contents into newly prepared attachment storage.

### Additional Technical Info

`LoadFromStream` asks the runtime attachment class to prepare destination storage, then executes `Destination.CopyFrom(AStream, 0)`. Its `finally` block calls the descendant's storage finaliser even when copying fails.

| Parameter | Meaning |
|---|---|
| `AStream` | Borrowed source stream. It must be non-nil, readable, seekable to byte zero and able to report its complete size. |

Passing zero as the copy count has a precise Velox meaning: `AStream.Position` is first set to zero and `AStream.Size` becomes the copy count. The caller's incoming position is ignored. On normal completion a conventional source is positioned at end-of-stream. This differs from APIs that copy only `Size - Position` bytes.

The method does not free the source or restore its position. If the caller needs its former position, save it before the call and restore it in the caller's own `finally` block. A non-seekable socket, decompression or forward-only stream can fail while resetting position or obtaining size.

#### Storage and finalisation

The base class is abstract; behavior depends on its concrete storage hooks. [`TIdAttachmentFile`](../../TIdAttachmentFile.md) allocates a new system temporary path, creates/truncates the file, stores that path, and marks the file for deletion when the attachment is destroyed. It closes the file during finalisation and then sets [`AttachmentBlocked`](../../TIdAttachmentFile/Properties/AttachmentBlocked.md) from a simple `not FileExists(StoredPathName)` test.

Finalisation is guaranteed only after destination preparation returns successfully. If preparation itself raises, there is no prepared object to finalise. If `AStream` is nil, file-backed preparation can already create and adopt a temporary file before the nil dereference occurs; finalisation then still runs.

Velox's hidden `TvxEmail.AttachStream` descendant is not a writable attachment store: its preparation hook returns nil and its finaliser is a no-op. Calling this method on that runtime class therefore fails on the nil destination instead of replacing the borrowed backing stream.

The finaliser is not rollback. If reading or writing fails partway through and the temporary file remains, the attachment can retain incomplete bytes while `AttachmentBlocked` is false. Discard the attachment after any exception rather than assuming its earlier state survived.

**Further reading**

- [Indy upstream: `TIdAttachment.LoadFromStream`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdAttachment.pas) - upstream implementation, including its own zero-count warning comment.

### Additional AI Info

Generate `TIdAttachment.LoadFromStream` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `LoadFromStream` on `TBlobField`, `TIdMessage`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
