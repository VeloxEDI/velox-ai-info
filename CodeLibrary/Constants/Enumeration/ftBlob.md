---
title: ftBlob
description: Identifies a generic binary large object whose bytes are normally accessed through a dataset-provided blob stream rather than the record buffer.
sidebar_position: 89
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, blob, binary, stream]
---

```Delphi
ftBlob = 15
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Field: TField;
begin
  // Check the field type before reading this field from the current record.
  if not DATA1.Active then Exit;
  Field := DATA1.FindField('Payload');
  if Field = nil then Exit;
  Value := Field.DataType = ftBlob;
end;
```

### Usage

`ftBlob` identifies a generic binary large object whose bytes are normally accessed through a dataset-provided blob stream rather than the record buffer.

### Additional Technical Info

`ftBlob` is declaration ordinal 15 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It is the provider-neutral marker for a binary large object (BLOB). The value describes field metadata; it does not identify a file format, character encoding, compression method or MIME type.

Velox normally represents this member with `TBlobField`. Use the field or dataset's blob-stream operations for large values. Reading `AsBytes`, `AsVariant` or `AsString` materialises the complete value and therefore has memory proportional to the blob size.

Treat the bytes as opaque until the schema or producer supplies a format. `AsString` is especially unsafe for arbitrary binary content because the generic blob path decodes bytes through the host ANSI encoding. Empty and Null are distinct provider concepts, although modified zero-length blobs require dataset-specific handling. Stream lifetime, edit state, transaction scope, maximum LOB size and concurrent access are all controlled by the concrete dataset/provider.

### Additional AI Info

When generating a field definition, select `ftBlob` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
