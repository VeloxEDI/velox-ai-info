---
title: Fields
description: Returns the live TFields collection whose entries expose schema metadata and values for the current record.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, fields, current-record, collection]
---

```Delphi
property Fields: TFields read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Read the live TFields collection whose entries expose schema metadata and values for the current record.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  if Data.FieldCount > 0 then
    Value := Data.Fields[0].Value;
end;
```

### Usage

Returns the live TFields collection whose entries expose schema metadata and values for the current record.

- Prefer [`FieldByName`](../Methods/FieldByName.md) for stable semantic access; use indexes only under governed schema order.
- Do not free the collection or its dataset-owned fields.
- Check Active/current-row state before reading and enter edit state before writing.

### Additional Technical Info

`Fields` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). The collection is dataset-owned; callers must not free it or retain it beyond dataset/field lifecycle changes.

The property helper returns `FFields` directly. Its zero-based entries are `TField` components, and each field's Value/As... access reads or writes the current record buffer. Writes require edit/insert state and pass through field conversions/events.

Field order drives the positional `AppendRecord` and `InsertRecord` APIs.

#### Related members

[`FieldCount`](FieldCount.md) supplies the valid index range. Visible [`TFields`](../../../Data/TFields.md) documents its own methods/properties.

### Additional AI Info

Use `Data.Fields` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
