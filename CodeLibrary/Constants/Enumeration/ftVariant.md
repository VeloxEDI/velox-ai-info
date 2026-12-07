---
title: ftVariant
description: Identifies a Variant-valued field whose runtime subtype, Null, Empty and conversion behavior remain part of each value.
sidebar_position: 137
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, variant, 'null', empty, subtype]
---

```Delphi
ftVariant = 32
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
  Value := Field.DataType = ftVariant;
end;
```

### Usage

`ftVariant` identifies a Variant-valued field whose runtime subtype, Null, Empty and conversion behaviour remain part of each value.

### Additional Technical Info

`ftVariant` is ordinal 32 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TVariantField`, which stores/converts a complete Variant rather than one fixed scalar family.

Inspect the runtime Variant subtype before converting. Null, Empty, Unassigned, numeric widths, dates, strings, arrays, interfaces and custom Variants have different semantics. Stringifying first can lose type, precision, locale, array bounds and Null/Empty distinctions; direct numeric/date conversions can raise.

Do not assume every provider preserves every Variant subtype or by-reference flag. Normalize to an explicit destination schema and define unsupported-subtype handling. Avoid retaining live interface/object Variants beyond their owner.

### Additional AI Info

When generating a field definition, select `ftVariant` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
