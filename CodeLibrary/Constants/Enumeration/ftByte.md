---
title: ftByte
description: Identifies an unsigned 8-bit integer field with value range 0 through 255.
sidebar_position: 91
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, integer, unsigned, byte]
---

```Delphi
ftByte = 44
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
  Value := Field.DataType = ftByte;
end;
```

### Usage

`ftByte` identifies an unsigned 8-bit integer field with value range 0 through 255.

### Additional Technical Info

`ftByte` is declaration ordinal 44 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies an unsigned 8-bit integer domain, 0..255. It is a scalar numeric field, not [`ftBytes`](ftBytes.md), which represents byte sequences.

Negative or greater-than-255 assignments require provider conversion/range handling and must not be silently wrapped. Null, validation constraints and database type remain separate metadata. Avoid confusing the alphabetical sidebar position 91 with ordinal 44 or the value range.

### Additional AI Info

When generating a field definition, select `ftByte` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
