---
title: FieldCount
description: Returns the number of currently instantiated field components in the dataset's Fields collection.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, fieldcount, schema, index]
---

```Delphi
property FieldCount: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Count: Integer;
begin
  // FieldCount returns the number of currently instantiated field components in the dataset's Fields collection.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Count := Data.FieldCount;
  Value := Count;
end;
```

### Usage

`FieldCount` returns the number of currently instantiated field components in the dataset's Fields collection.

- Re-read after open/schema changes.
- Guard zero before calculating `FieldCount - 1`.
- Do not compare with RecordCount.

#### Usage guidance

- Re-read after open/schema changes.
- Guard zero before calculating `FieldCount - 1`.
- Do not compare with RecordCount.
- Field order can be significant to AppendRecord/InsertRecord and must be governed before positional writes.

### Additional Technical Info

`FieldCount` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It counts fields, not records, field definitions or non-null values.

The compiled getter returns `FFields.Count`. Dynamic fields are normally created/opened with the dataset and can be destroyed/recreated on lifecycle/schema changes; persistent fields can have a different lifecycle.

#### Related members

[`Fields`](Fields.md) returns the collection. [`GetFieldNames`](../Methods/GetFieldNames.md) exports names and [`RecordCount`](RecordCount.md) counts rows.

### Additional AI Info

Use `Data.FieldCount` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
