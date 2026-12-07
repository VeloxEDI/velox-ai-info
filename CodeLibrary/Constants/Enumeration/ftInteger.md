---
title: ftInteger
description: Identifies a signed 32-bit integer field with range -2,147,483,648 through 2,147,483,647.
sidebar_position: 109
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, integer, signed, int32]
---

```Delphi
ftInteger = 3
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
  Value := Field.DataType = ftInteger;
end;
```

### Usage

`ftInteger` identifies a signed 32-bit integer field with range -2,147,483,648 through 2,147,483,647.

### Additional Technical Info

`ftInteger` is declaration ordinal 3 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies a signed 32-bit field with range -2,147,483,648..2,147,483,647.

The member does not define database nullability, identity behavior, validation or display formatting. Check range before narrowing from Int64/unsigned/text/decimal inputs; never rely on overflow wrapping. For generated identities use [`ftAutoInc`](ftAutoInc.md) metadata instead.

### Additional AI Info

When generating a field definition, select `ftInteger` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
