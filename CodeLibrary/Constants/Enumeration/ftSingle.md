---
title: ftSingle
description: Identifies a Single-precision binary floating field with substantially less precision than ftFloat.
sidebar_position: 123
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, single, float32, precision]
---

```Delphi
ftSingle = 51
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
  Value := Field.DataType = ftSingle;
end;
```

### Usage

`ftSingle` identifies a Single-precision binary floating field with substantially less precision than ftFloat.

### Additional Technical Info

`ftSingle` is declaration ordinal 51 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies IEEE-style Single/binary32 values, typically about 7 significant decimal digits—far less than [`ftFloat`](ftFloat.md).

Expect rounding when values arrive through Double/decimal/text providers. Use tolerance-aware comparisons and never use Single for money or exact identifiers. Provider support, NaN/Infinity and Null remain separate concerns.

### Additional AI Info

When generating a field definition, select `ftSingle` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
