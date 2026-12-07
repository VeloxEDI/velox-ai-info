---
title: ftWideString
description: Identifies variable Unicode character data whose declared Size and database encoding remain provider-level metadata.
sidebar_position: 139
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, string, unicode, size]
---

```Delphi
ftWideString = 24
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
  Value := Field.DataType = ftWideString;
end;
```

### Usage

`ftWideString` identifies variable Unicode character data whose declared Size and database encoding remain provider-level metadata.

### Additional Technical Info

`ftWideString` is declaration ordinal 24 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies a bounded, variable-length Unicode character field.

A new base string field begins with `Size = 20`; live field definitions override that metadata. `Size` is not a portable byte limit: database characters, Unicode scalar values, UTF-16 code units and encoded storage bytes can differ.

Use this family when the provider exposes Unicode-capable text. Converting it to ANSI can lose characters. Conversely, the enum does not guarantee that the destination database accepts every Unicode value or preserves normalization, supplementary characters or trailing spaces. Those properties depend on the driver, database character set and collation.

Null remains distinct from `''`. Validate length using the destination's definition rather than string length alone, and do not assume that local case/ordering rules reproduce database comparisons. Use [`ftFixedWideChar`](ftFixedWideChar.md) for fixed-width metadata and [`ftWideMemo`](ftWideMemo.md) for large Unicode text.

### Additional AI Info

When generating a field definition, select `ftWideString` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
