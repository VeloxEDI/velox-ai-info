---
title: ftTypedBinary
description: Identifies provider-defined typed binary large-object data whose representation is not described by the enum itself.
sidebar_position: 134
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, typed-binary, blob, provider]
---

```Delphi
ftTypedBinary = 21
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
  Value := Field.DataType = ftTypedBinary;
end;
```

### Usage

`ftTypedBinary` identifies provider-defined typed binary large-object data whose representation is not described by the enum itself.

### Additional Technical Info

`ftTypedBinary` is declaration ordinal 21 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It marks binary large-object data with a type understood by the originating dataset/provider. It does not name that type or define a portable serialization.

Raw `LoadFromStream` does not add that wrapper. Code using the two assignment paths can therefore store different byte sequences.

Do not infer an image, OLE object or other format from this enum. Establish the provider type and whether the stored value contains a Velox header before decoding or exporting it. Generic `SaveToStream` copies stored bytes; the persistent-object path can recognise and skip a valid header. Whole-value byte access has memory proportional to payload size.

For portable integrations, prefer an explicit schema/content-type marker plus [`ftBlob`](ftBlob.md). Treat unknown typed binary as untrusted opaque content.

### Additional AI Info

When generating a field definition, select `ftTypedBinary` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
