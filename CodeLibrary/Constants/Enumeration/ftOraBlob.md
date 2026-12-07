---
title: ftOraBlob
description: "ftOraBlob identifies a legacy Oracle BLOB provider type that Velox exposes through generic binary blob streaming."
sidebar_position: 115
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, oracle, blob, binary, legacy]
---

```Delphi
ftOraBlob = 30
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
  Value := Field.DataType = ftOraBlob;
end;
```

### Usage

`ftOraBlob` identifies a legacy Oracle BLOB provider type that Velox exposes through generic binary blob streaming.

### Additional Technical Info

`ftOraBlob` is declaration ordinal 30 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It is the historic Velox provider marker for an Oracle 8 binary large object. Modern providers may instead report a generic [`ftBlob`](ftBlob.md), so code should normally test for the required capability rather than demand this legacy member.

The installed RTL maps `ftOraBlob` to `TBlobField` and treats it as base `ftBlob` during compatibility checks. Access therefore follows the dataset's blob-stream implementation. The marker supplies no file type, MIME type, compression, character encoding or object schema.

Use opaque byte or stream operations unless the column contract defines a payload. Whole-value conversions consume memory proportional to LOB size. Oracle locator lifetime, transaction visibility, prefetching, maximum size and concurrent-read behavior belong to the active database driver and session; this constant does not stabilise them.

When moving values across providers, preserve Null separately from a zero-length LOB and verify whether a live locator remains valid after scrolling, closing or committing. Do not retain the ordinal as an external database type code.

### Additional AI Info

When generating a field definition, select `ftOraBlob` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
