---
title: ftStream
description: Identifies a live TStream object parameter whose ownership, current position and read/write capabilities are API-defined.
sidebar_position: 125
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, stream, parameter, ownership, position]
---

```Delphi
ftStream = 48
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
  Value := Field.DataType = ftStream;
end;
```

### Usage

`ftStream` identifies a live TStream object parameter whose ownership, current position and read/write capabilities are API-defined.

### Additional Technical Info

`ftStream` is ordinal 48 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It marks a `TStream` object parameter and has no default ordinary field class.

The enum does not say whether the stream is readable, writable, seekable, memory-backed or file-backed. The current `Position` is part of the call contract: a consumer may read from it, reset it or leave it at end. Ownership is separate; never free or retain a caller-owned stream without explicit permission.

Bound reads/copies for untrusted or very large streams, propagate errors, and avoid assuming `Size` is available. Streams are generally mutable and not inherently thread-safe.

### Additional AI Info

When generating a field definition, select `ftStream` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
