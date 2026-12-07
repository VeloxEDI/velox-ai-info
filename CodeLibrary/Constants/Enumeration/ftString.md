---
title: ftString
description: Identifies variable narrow character data whose Size and ANSI conversion behavior come from the concrete field and provider.
sidebar_position: 126
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, string, ansi, encoding, size]
---

```Delphi
ftString = 1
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
  Value := Field.DataType = ftString;
end;
```

### Usage

`ftString` identifies variable narrow character data whose Size and ANSI conversion behaviour come from the field and provider.

### Additional Technical Info

`ftString` is declaration ordinal 1 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies a normal variable-length field in traditional narrow/ANSI string family.

A new field defaults to `Size = 20`, but provider or persistent field metadata determines the live capacity; never infer a database column's length from that constructor default. The enum itself promises only the field family.

On the current Windows build, ANSI conversion can depend on the process/system code page. Assigning Unicode characters that are not representable can be lossy. Use [`ftWideString`](ftWideString.md) for Unicode data where supported. Treat `Size` as provider metadata, not a universal UTF-8 byte limit: characters, UTF-16 code units and encoded bytes can have different counts.

Null is distinct from `''`. Provider collation, trailing-space treatment and case sensitivity control database comparisons; a string comparison may not reproduce them. Validate and truncate deliberately before assignment because drivers can reject, truncate or transform oversized values differently.

### Additional AI Info

When generating a field definition, select `ftString` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
