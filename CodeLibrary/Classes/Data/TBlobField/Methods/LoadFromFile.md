---
title: LoadFromFile
description: Replaces the current record's BLOB value with every byte from a read-only source file.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, blob, file, destructive]
---

```Delphi
procedure LoadFromFile(const FileName: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Blob: TBlobField;
begin
  // DATA_Self and its Payload field must already exist.
  DATA_Self.Edit;
  Blob := TBlobField(DATA_Self.FieldByName('Payload'));
  Blob.LoadFromFile('C:\Fictional\Inbound\payload.bin');
  Value := not Blob.IsNull;
  // The surrounding flow decides when to Post or cancel this edit.
end;
```

### Usage

`LoadFromFile` replaces the current record's BLOB value with every byte from a read-only source file.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `FileName` | `string`, `const` | Source path visible to the executing Velox process. Relative paths use that process's current directory. |

**Errors**

Missing/denied files, invalid paths, wrong field type, inactive or invalid records, read-only fields, non-editing datasets, allocation failures and file/BLOB read or write errors can raise. There is no rollback to the previous BLOB after the write stream is created; a failure can leave a truncated or partial record buffer. Dataset-specific finalisation can route an error through the host exception handler.

**Usage notes**

Validate the path and place the dataset in the correct editing state before calling. Use the surrounding flow's normal cancel/recovery path on failure and post/apply only after the load succeeds.

### Additional Technical Info

`LoadFromFile` reads the complete source file and replaces the BLOB buffer for the current dataset record. It changes dataset state only; it does not post the record, apply updates or commit a database transaction.

`LoadFromStream` creates a dataset BLOB stream in `bmWrite` mode and calls `TStream.CopyFrom(Source, 0)`.

For Count zero, Velox rewinds the file stream to offset zero, obtains its Size and copies that exact number of bytes. On the common client-dataset path, constructing the write BLOB stream requires edit, insert or new-value state and truncates the prior value before copying.

**Behaviour**

- The source is opened before the dataset write stream is created. A not-editing failure can therefore occur after the file was successfully opened, although the file is still closed.
- The open handle denies concurrent write access while the copy runs but permits other readers. A conflicting existing handle prevents the source from opening.
- On a successful non-empty load, the current client-dataset record buffer contains the file bytes and the field is marked modified when the internal stream closes.
- Loading a zero-byte file performs no stream write. The common client-dataset path can therefore represent it as null rather than a distinct non-null empty BLOB.

**Side effects**

Reads a host file, replaces the current record's BLOB buffer and marks the field/dataset modified according to the owning dataset. It never deletes, moves or changes the source file.

**Related entries**

- [`LoadFromStream`](LoadFromStream.md) performs the same BLOB replacement from a caller-owned stream.
- [`SaveToFile`](SaveToFile.md) creates or replaces a file from the current BLOB.

### Additional AI Info

Generate `TBlobField.LoadFromFile` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `LoadFromFile` on `TIdAttachment`, `TIdMessage`. Use the receiver’s declaration to choose the call.

Validate the path and place the dataset in the correct editing state before calling. Use the surrounding flow's normal cancel/recovery path on failure and post/apply only after the load succeeds.

<small>Created 2026-07-15</small>
