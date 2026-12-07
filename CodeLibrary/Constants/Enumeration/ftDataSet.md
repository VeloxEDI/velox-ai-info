---
title: ftDataSet
description: Identifies a nested dataset field whose rows and child fields are owned and exposed by the parent provider.
sidebar_position: 96
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, nested, structured, ownership]
---

```Delphi
ftDataSet = 29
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
  Value := Field.DataType = ftDataSet;
end;
```

### Usage

`ftDataSet` identifies a nested dataset field whose rows and child fields are owned and exposed by the parent provider.

### Additional Technical Info

`ftDataSet` is ordinal 29 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TDataSetField`, which exposes a `NestedDataSet` and child `Fields` under a structured parent value.

This is a nested rowset, not a connection or an independent top-level dataset. Its lifecycle, current row, editability and update propagation remain tied to the parent field/dataset. Do not free the nested dataset or retain it after the parent closes, scrolls or destroys its fields.

When mapping, define whether a Null parent, empty nested dataset and one row of Null children are distinct. Preserve row order only when the provider/schema defines it. Repeated navigation can trigger provider work; process each nested dataset in a bounded pass.

### Additional AI Info

When generating a field definition, select `ftDataSet` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
