---
title: ftFixedChar
description: Identifies fixed-width narrow character data whose Size, padding and ANSI code-page conversion remain provider-sensitive.
sidebar_position: 101
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, string, fixed-width, ansi, padding]
---

```Delphi
ftFixedChar = 23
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
  Value := Field.DataType = ftFixedChar;
end;
```

### Usage

`ftFixedChar` identifies fixed-width narrow character data whose Size, padding and ANSI code-page conversion remain provider-sensitive.

### Additional Technical Info

`ftFixedChar` is declaration ordinal 23 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies fixed-width character data in the narrow/ANSI string family, commonly corresponding to a database `CHAR` column.

The installed RTL uses `TStringField`, sets its `FixedChar` property from either this data type or the field-definition fixed attribute, and treats it as base `ftString` during compatibility checks. `Size` is field metadata; it is not reliably a UTF-16 byte count. Encoding and representability depend on the dataset/provider and host code page.

Fixed-width sources may right-pad values, normally with spaces. Providers differ on whether padding is returned, trimmed, preserved during assignment or significant in comparisons. Do not use the enum alone to decide business equality, identifier normalization or message length. Inspect the actual value and destination rules, and trim only when the data contract permits it.

Assigning Unicode characters through a narrow field can replace or lose characters that are not representable in the active encoding. Prefer [`ftFixedWideChar`](ftFixedWideChar.md) for fixed-width Unicode metadata and [`ftString`](ftString.md) when length is variable.

### Additional AI Info

When generating a field definition, select `ftFixedChar` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
