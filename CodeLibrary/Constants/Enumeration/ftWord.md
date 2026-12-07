---
title: ftWord
description: Identifies an unsigned 16-bit integer field with range 0 through 65,535.
sidebar_position: 140
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, uint16, unsigned, word]
---

```Delphi
ftWord = 4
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
  Value := Field.DataType = ftWord;
end;
```

### Usage

`ftWord` identifies an unsigned 16-bit integer field with range 0 through 65,535.

### Additional Technical Info

`ftWord` is declaration ordinal 4 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies unsigned 16-bit values 0..65,535.

Do not confuse declaration ordinal 4 or sidebar position 136 with the value domain. Negative assignments and narrowing require explicit validation; signed Smallint cannot represent 32,768..65,535. Null/provider/database constraints remain separate.

### Additional AI Info

When generating a field definition, select `ftWord` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
