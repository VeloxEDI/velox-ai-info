---
title: ftUnknown
description: "ftUnknown identifies the zero sentinel for an unknown or unresolved field type and has no default Velox field class."
sidebar_position: 135
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, unknown, sentinel, validation]
---

```Delphi
ftUnknown = 0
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
  Value := Field.DataType = ftUnknown;
end;
```

### Usage

`ftUnknown` identifies the zero sentinel for an unknown or unresolved field type and has no default Velox field class.

### Additional Technical Info

`ftUnknown` is ordinal 0 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It means the type is unknown or undetermined. The installed RTL has no default field class for it.

Treat it as unresolved metadata, not a string, Variant or safe generic value. It can indicate an uninitialised parameter, unsupported provider type or incomplete schema discovery. Stop type-dependent conversion and obtain the real metadata or handle the value through an explicitly supported provider path.

Do not persist ordinal zero as a substitute for a real external type or silently coerce unknown values; that can hide schema drift and data loss.

### Additional AI Info

When generating a field definition, select `ftUnknown` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
