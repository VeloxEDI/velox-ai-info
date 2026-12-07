---
title: ftFMTBcd
description: Identifies formatted BCD decimal fields that retain explicit precision and scale beyond the conventional Currency-compatible BCD family.
sidebar_position: 104
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, fmtbcd, decimal, precision, scale]
---

```Delphi
ftFMTBcd = 37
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
  Value := Field.DataType = ftFMTBcd;
end;
```

### Usage

`ftFMTBcd` identifies formatted BCD decimal fields that retain explicit precision and scale beyond the conventional Currency-compatible BCD family.

### Additional Technical Info

`ftFMTBcd` is declaration ordinal 37 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies formatted BCD decimal fields, for which precision and scale are separate, material schema properties.

The enum alone does not state either value. Inspect the actual field definition/provider and keep arithmetic/serialization in a decimal-capable representation. Converting to Currency can lose range/scale; converting to Float can lose decimal exactness. Define rounding explicitly whenever a destination has narrower scale.

### Additional AI Info

When generating a field definition, select `ftFMTBcd` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
