---
title: ftObject
description: Identifies a DataSnap TObject parameter reference rather than a persisted scalar or structured dataset field.
sidebar_position: 114
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, object, datasnap, parameter, ownership]
---

```Delphi
ftObject = 50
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
  Value := Field.DataType = ftObject;
end;
```

### Usage

`ftObject` identifies an object parameter reference rather than a persisted scalar or structured dataset field.

### Additional Technical Info

`ftObject` is ordinal 50 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). The installed RTL has no default ordinary field class for it.

It represents a live object reference or framework-marshalled object, not a serializable pointer value. The calling API determines the required class, instance ownership and whether the receiver may mutate, retain or free it. Never persist the address, assume ownership from the enum or cast without verifying the expected type.

Object graphs can expose methods, secrets and mutable process state. Limit use to trusted in-process/framework contracts and treat nil separately.

### Additional AI Info

When generating a field definition, select `ftObject` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
