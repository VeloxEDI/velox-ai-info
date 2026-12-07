---
title: ftSmallint
description: Identifies a signed 16-bit integer field with range -32,768 through 32,767.
sidebar_position: 124
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, int16, signed, smallint]
---

```Delphi
ftSmallint = 2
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
  Value := Field.DataType = ftSmallint;
end;
```

### Usage

`ftSmallint` identifies a signed 16-bit integer field with range -32,768 through 32,767.

### Additional Technical Info

`ftSmallint` is declaration ordinal 2 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies signed 16-bit values -32,768..32,767.

Validate range before narrowing from Integer/Int64/decimal/text input and preserve Null separately. The enum does not define database column constraints or overflow handling; never depend on truncation/wraparound.

### Additional AI Info

When generating a field definition, select `ftSmallint` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
