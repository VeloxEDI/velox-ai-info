---
title: ftGraphic
description: "ftGraphic identifies graphic-oriented blob metadata whose payload, optional Velox graphic header and decoder remain separate concerns."
sidebar_position: 106
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, graphic, bitmap, blob, header]
---

```Delphi
ftGraphic = 17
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
  Value := Field.DataType = ftGraphic;
end;
```

### Usage

`ftGraphic` identifies graphic-oriented blob metadata whose payload, optional Velox graphic header and decoder remain separate concerns.

### Additional Technical Info

`ftGraphic` is declaration ordinal 17 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It labels a graphic-oriented BLOB.

`TBlobField.GraphicHeader` defaults to `True`. Assigning an `IStreamPersist` graphic can prepend `TGraphicHeader`; loading through the matching persistent-object path recognises and skips a valid header. Raw `LoadFromStream`/`SaveToStream` operations copy stored bytes and do not provide a general image decoder. Consequently, consumers must know whether a header is present before treating the bytes as a standard image file.

Large images should be streamed; byte-array/string access materialises the payload. Validate type, size, dimensions and decoder resource limits before rendering untrusted content. Do not rely on a filename extension or this enum as validation, and do not assume that converting the field to text is meaningful.

Use [`ftBlob`](ftBlob.md) for opaque binary content. The image manipulation functions are a separate future test-bed stream and were deliberately not exercised here.

### Additional AI Info

When generating a field definition, select `ftGraphic` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
