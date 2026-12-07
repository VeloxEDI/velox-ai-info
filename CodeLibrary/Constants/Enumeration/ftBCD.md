---
title: ftBCD
description: Identifies the Currency-compatible BCD decimal field family, distinct from binary floating point and from the wider formatted-BCD type.
sidebar_position: 88
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, bcd, decimal, precision]
---

```Delphi
ftBCD = 8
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
  Value := Field.DataType = ftBCD;
end;
```

### Usage

`ftBCD` identifies the Currency-compatible BCD decimal field family, distinct from binary floating point and from the wider formatted-BCD type.

### Additional Technical Info

`ftBCD` is declaration ordinal 8 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies conventional BCD field family, whose common value interface is compatible with `Currency` limits. It is decimal metadata, not a binary `Double`.

Inspect field/provider precision and scale rather than assuming that every database DECIMAL maps losslessly. Values outside Currency-compatible range/scale may require [`ftFMTBcd`](ftFMTBcd.md) or provider-specific handling. Conversion through Float/String can round or become locale-dependent; Null remains a separate field state.

### Additional AI Info

When generating a field definition, select `ftBCD` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
