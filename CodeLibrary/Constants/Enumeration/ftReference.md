---
title: ftReference
description: Identifies a database REF value exposed through a specialised nested-dataset reference field.
sidebar_position: 121
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, reference, ref, nested]
---

```Delphi
ftReference = 28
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
  Value := Field.DataType = ftReference;
end;
```

### Usage

`ftReference` identifies a database REF value exposed through a specialised nested-dataset reference field.

### Additional Technical Info

`ftReference` is ordinal 28 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TReferenceField`, a `TDataSetField` descendant with `ReferenceTableName` metadata and nested-dataset behavior.

It is a database object/reference concept, not a Pascal pointer, URL or foreign-key scalar. Identity, dereferencing, update behavior, dangling references and transaction visibility are provider/database contracts. Do not serialize an internal reference representation or assume it remains valid outside its session.

Use schema-supported identity values for cross-system mappings. Keep a Null reference distinct from a referenced row whose fields are Null.

### Additional AI Info

When generating a field definition, select `ftReference` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
