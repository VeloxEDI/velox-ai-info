---
title: ftParadoxOle
description: "ftParadoxOle identifies legacy Paradox OLE large-object metadata that Velox handles as opaque blob content."
sidebar_position: 119
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, paradox, ole, blob, legacy]
---

```Delphi
ftParadoxOle = 19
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
  Value := Field.DataType = ftParadoxOle;
end;
```

### Usage

`ftParadoxOle` identifies legacy Paradox OLE large-object metadata that Velox handles as opaque blob content.

### Additional Technical Info

`ftParadoxOle` is declaration ordinal 19 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It labels an embedded OLE value from legacy Paradox storage. It does not create a COM/OLE object or make the stored content trustworthy.

The installed RTL maps this member to `TBlobField` and treats it as base `ftBlob` for compatibility checks. Read and write it as opaque bytes through the dataset's blob stream unless the originating Paradox schema and object format are known. The enum supplies no embedded-application identity, container version or portable conversion contract.

Legacy embedded objects can depend on unavailable applications, proprietary serialization and platform-specific behavior. Preserve source bytes during archival or migration, record their origin/content type separately, and use a deliberately isolated converter if interpretation is required. Do not activate untrusted OLE content as part of ordinary mapping.

New designs should use an explicit content type and a documented portable payload. Use [`ftBlob`](ftBlob.md) for generic binary LOB semantics; retain this member only for genuine provider compatibility.

### Additional AI Info

When generating a field definition, select `ftParadoxOle` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
