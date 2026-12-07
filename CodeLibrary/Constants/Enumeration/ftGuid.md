---
title: ftGuid
description: "ftGuid identifies GUID metadata represented by Velox's specialised string field and convertible to a TGUID value."
sidebar_position: 107
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, guid, uuid, string]
---

```Delphi
ftGuid = 35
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
  Value := Field.DataType = ftGuid;
end;
```

### Usage

`ftGuid` identifies GUID metadata represented by Velox's specialised string field and convertible to a TGUID value.

### Additional Technical Info

`ftGuid` is ordinal 35 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). Velox maps it to `TGuidField`, a `TStringField` descendant, and treats it as base string metadata during field compatibility.

The logical value is a 128-bit GUID, but the provider can store text or native binary. Do not assume braces, hyphen case, byte order or field length from the enum. Parse to a GUID for validation/comparison and emit the exact destination format; string comparison can be affected by formatting rather than identity.

Null is distinct from the all-zero GUID and from empty/invalid text. Conversion can raise on malformed values. Avoid generating identifiers by string manipulation; use the approved GUID functions.

### Additional AI Info

When generating a field definition, select `ftGuid` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
