---
title: ftExtended
description: Identifies an Extended floating field whose effective precision and storage depend on platform, field class and provider.
sidebar_position: 100
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, floating-point, extended, precision]
---

```Delphi
ftExtended = 45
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
  Value := Field.DataType = ftExtended;
end;
```

### Usage

`ftExtended` identifies an Extended floating field whose effective precision and storage depend on platform, field class and provider.

### Additional Technical Info

`ftExtended` is declaration ordinal 45 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies the Extended floating family, but effective Extended precision differs by target platform and a database/provider may map it through another representation.

It is binary floating point: many decimal fractions are approximate, NaN/Infinity/provider support varies, and exact equality/money/decimal identifiers are unsafe uses. Preserve the source schema and actual field class rather than assuming the enum guarantees wider-than-Double storage.

### Additional AI Info

When generating a field definition, select `ftExtended` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
