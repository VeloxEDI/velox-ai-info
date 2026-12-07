---
title: ftShortint
description: Identifies a signed 8-bit integer field with range -128 through 127.
sidebar_position: 122
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, int8, signed, shortint]
---

```Delphi
ftShortint = 43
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
  Value := Field.DataType = ftShortint;
end;
```

### Usage

`ftShortint` identifies a signed 8-bit integer field with range -128 through 127.

### Additional Technical Info

`ftShortint` is declaration ordinal 43 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies signed 8-bit values -128..127. It differs from unsigned [`ftByte`](ftByte.md).

Check range before assignment and preserve Null separately. Database/provider support may expose a wider physical type while the field enforces this logical domain; do not depend on wraparound.

### Additional AI Info

When generating a field definition, select `ftShortint` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
