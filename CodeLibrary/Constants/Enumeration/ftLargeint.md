---
title: ftLargeint
description: Identifies a signed 64-bit integer field and requires care when crossing Variant, JSON and JavaScript numeric boundaries.
sidebar_position: 111
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, int64, largeint, serialization]
---

```Delphi
ftLargeint = 25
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
  Value := Field.DataType = ftLargeint;
end;
```

### Usage

`ftLargeint` identifies a signed 64-bit integer field and requires care when crossing Variant, JSON and JavaScript numeric boundaries.

### Additional Technical Info

`ftLargeint` is declaration ordinal 25 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It identifies signed 64-bit values from -9,223,372,036,854,775,808 through 9,223,372,036,854,775,807.

The full domain is not exactly representable by IEEE-754 Double/JavaScript Number (exact integers end at 2^53-1). When crossing Variant/JSON/Excel/JavaScript boundaries, preserve large identifiers as decimal strings or another agreed 64-bit representation. Validate narrowing and Null separately.

### Additional AI Info

When generating a field definition, select `ftLargeint` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
