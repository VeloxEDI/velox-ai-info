---
title: ftLongWord
description: Identifies an unsigned 32-bit integer field with range 0 through 4,294,967,295.
sidebar_position: 112
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, uint32, unsigned, longword]
---

```Delphi
ftLongWord = 42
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
  Value := Field.DataType = ftLongWord;
end;
```

### Usage

`ftLongWord` identifies an unsigned 32-bit integer field with range 0 through 4,294,967,295.

### Additional Technical Info

`ftLongWord` is declaration ordinal 42 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies an unsigned 32-bit domain, 0..4,294,967,295.

Values above signed Integer maximum require a compatible Variant/provider/destination type; casting through signed 32-bit can appear negative. Validate negative inputs and narrowing rather than wrapping.

### Additional AI Info

When generating a field definition, select `ftLongWord` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
