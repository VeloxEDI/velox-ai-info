---
title: ftFloat
description: Identifies the Double-precision binary floating field family and its approximation, comparison and decimal-round-trip limits.
sidebar_position: 103
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, float, double, precision]
---

```Delphi
ftFloat = 6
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
  Value := Field.DataType = ftFloat;
end;
```

### Usage

`ftFloat` identifies the Double-precision binary floating field family and its approximation, comparison and decimal-round-trip limits.

### Additional Technical Info

`ftFloat` is declaration ordinal 6 of [`TFieldType`](../../Types/Enumerations/TFieldType.md) and denotes the common Double-precision binary floating field family. It typically provides about 15-16 significant decimal digits, not exact decimal storage.

Use tolerance/domain-aware comparison and an explicit invariant serialization format. Do not use Float for currency, exact decimal identifiers or values requiring preserved database DECIMAL scale. Null and provider conversion/overflow behavior remain independent.

### Additional AI Info

When generating a field definition, select `ftFloat` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
