---
title: ftBoolean
description: Identifies a Boolean dataset field while leaving Null as an independent third state and provider encodings outside the enum.
sidebar_position: 90
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, field, boolean, 'null']
---

```Delphi
ftBoolean = 5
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
  Value := Field.DataType = ftBoolean;
end;
```

### Usage

`ftBoolean` identifies a Boolean dataset field while leaving Null as an independent third state and provider encodings outside the enum.

### Additional Technical Info

`ftBoolean` is declaration ordinal 5 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies a logical True/False field. `Field.IsNull` remains independent, so nullable data has three observable states: Null, False and True.

The enum does not define database encodings such as 0/1, Y/N or BIT, nor text serialization. Use the field/provider conversion and define outbound representation explicitly. Never coerce Null to False unless the business contract requires that loss of distinction.

### Additional AI Info

When generating a field definition, select `ftBoolean` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
