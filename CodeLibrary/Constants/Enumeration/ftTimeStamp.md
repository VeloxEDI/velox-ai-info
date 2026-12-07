---
title: ftTimeStamp
description: Identifies a structured dbExpress-style SQL timestamp containing calendar and clock components but no timezone offset.
sidebar_position: 128
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, timestamp, sqltimestamp, dbexpress]
---

```Delphi
ftTimeStamp = 36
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
  Value := Field.DataType = ftTimeStamp;
end;
```

### Usage

`ftTimeStamp` identifies a structured dbExpress-style SQL timestamp containing calendar and clock components but no timezone offset.

### Additional Technical Info

`ftTimeStamp` is declaration ordinal 36 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TSQLTimeStampField`, whose native value is a `TSQLTimeStamp` record with separate year, month, day, hour, minute, second and fractions components.

The provider/database can have coarser or finer precision, so verify rounding when writing or moving timestamps. The structure carries no timezone or offset; calling it a timestamp does not establish UTC semantics.

`AsDateTime` converts the structure to floating serial value, losing the structured custom-Variant type and potentially precision. A Null field returns the all-zero `NullSQLTimeStamp` through structured access and zero through `AsDateTime`; `AsVariant` preserves Null. Preserve the Null flag separately from any zero/sentinel representation.

Use a defined wire format and explicit timezone policy. Choose [`ftTimeStampOffset`](ftTimeStampOffset.md) when the actual data contract retains an offset.

### Additional AI Info

When generating a field definition, select `ftTimeStamp` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
