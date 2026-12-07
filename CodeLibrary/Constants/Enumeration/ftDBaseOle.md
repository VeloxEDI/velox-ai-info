---
title: ftDBaseOle
description: "ftDBaseOle identifies legacy dBASE OLE large-object metadata that Velox handles through the generic blob field family."
sidebar_position: 99
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, dbase, ole, blob, legacy]
---

```Delphi
ftDBaseOle = 20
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
  Value := Field.DataType = ftDBaseOle;
end;
```

### Usage

`ftDBaseOle` identifies legacy dBASE OLE large-object metadata that Velox handles through the generic blob field family.

### Additional Technical Info

`ftDBaseOle` is declaration ordinal 20 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It labels an OLE value originating from legacy dBASE-compatible storage. It is a database/provider classification, not a Velox COM object or an instruction to activate embedded content.

The installed RTL maps the member to `TBlobField` and collapses it to base `ftBlob` for field-compatibility checks. Data is therefore normally read and written as opaque bytes through a provider-created blob stream. The enum does not define the OLE container version, embedded application, byte order or safe parser.

Preserve the original bytes when migrating data unless a trusted format-specific converter is available. Never execute, instantiate or render an untrusted embedded object merely because the column has this type. Providers that no longer support the historic dBASE OLE representation can expose the value differently or reject it; verify the live field definition and provider documentation.

For new integrations, prefer an explicit modern schema with a documented content type and length. Use [`ftBlob`](ftBlob.md) for generic binary LOB semantics; keep `ftDBaseOle` only when interoperating with an existing source that genuinely reports it.

### Additional AI Info

When generating a field definition, select `ftDBaseOle` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
