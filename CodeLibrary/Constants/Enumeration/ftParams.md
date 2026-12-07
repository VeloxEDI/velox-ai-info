---
title: ftParams
description: "ftParams identifies a live TParams collection in object-parameter marshalling rather than one parameter value."
sidebar_position: 120
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, dataset, params, parameter, object, ownership]
---

```Delphi
ftParams = 47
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
  Value := Field.DataType = ftParams;
end;
```

### Usage

`ftParams` identifies a live TParams collection in object-parameter marshalling rather than one parameter value.

### Additional Technical Info

`ftParams` is ordinal 47 of [`TFieldType`](../../Types/Enumerations/TFieldType.md). It marks a `TParams` object in parameter marshalling; it is not the type of an individual SQL parameter and has no default ordinary field class.

The collection contains named/positional `TParam` objects whose own `DataType`, direction, Null/value and size metadata remain independently significant. The enum does not transfer ownership. Do not free, reorder or retain the collection unless the API explicitly permits it, and never log credential/secret parameter values.

When copying parameters, preserve direction, names, types and Null rather than copying display strings alone.

### Additional AI Info

When generating a field definition, select `ftParams` only after matching the external field to the required Velox type. To inspect an existing field, compare its DataType with this named member of [TFieldType](../../Types/Enumerations/TFieldType.md).

<small>Created 2026-07-15</small>
