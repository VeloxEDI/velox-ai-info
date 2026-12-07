---
title: ftArray
description: Identifies a provider-defined database array represented by a structured object field and repeated child metadata.
sidebar_position: 86
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, array, structured, fields]
---

```Delphi
ftArray = 27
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
  Value := Field.DataType = ftArray;
end;
```

### Usage

`ftArray` identifies a provider-defined database array represented by a structured object field and repeated child metadata.

### Additional Technical Info

`ftArray` is ordinal 27 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TArrayField`, a structured `TObjectField`; its default `Size` is 10 but live metadata defines the actual array shape/capacity.

It is not a Velox Scripting dynamic array and does not imply zero-based indexing, contiguous memory or a particular Variant representation. Element type, bounds, dimensions, Null elements, update behavior and ordering are provider contracts. Use the field's child metadata and preserve the declared order/bounds when mapping.

Do not infer a JSON array or flatten nested values without an explicit schema. Large arrays can create many child fields and values, so avoid repeated full traversal when a single pass suffices.

### Additional AI Info

When generating a field definition, select `ftArray` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
