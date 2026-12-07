---
title: ftADT
description: Identifies a provider-defined abstract data type represented as a structured object field with named child fields.
sidebar_position: 85
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, adt, structured, fields]
---

```Delphi
ftADT = 26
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
  Value := Field.DataType = ftADT;
end;
```

### Usage

`ftADT` identifies a provider-defined abstract data type represented as a structured object field with named child fields.

### Additional Technical Info

`ftADT` is ordinal 26 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TADTField`, a `TObjectField` containing child `Fields`, indexed `FieldValues` and provider-supplied `ObjectType` metadata.

This is database structured data, not a Velox Scripting record declaration. Child names, order, nesting, Null behavior, update support and serialization come from the live field definition/provider. Inspect the child fields instead of converting the parent to an undocumented flat string or Variant array. Assignments can update multiple child values and therefore require an editable dataset and provider support.

Do not cache child field objects beyond their dataset/parent lifetime. Validate required children and preserve nested Nulls separately from a Null parent.

### Additional AI Info

When generating a field definition, select `ftADT` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
