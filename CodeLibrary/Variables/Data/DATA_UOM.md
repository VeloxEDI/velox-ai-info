---
title: "DATA_UOM"
description: "Provides the friendly dataset conventionally used for VxData unit-of-measure reference data."
sidebar_position: 87
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - uom
---

```Delphi
DATA_UOM: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_UOM, ['Num,integer', 'Code,string,50', 'UomCode,string,50', 'Description,string,100']);
  if not DATA_UOM.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_UOM.Append;
  DATA_UOM['Num'].AsInteger := 1;
  DATA_UOM['Code'].AsString := 'EACH';
  DATA_UOM['UomCode'].AsString := 'EA';
  DATA_UOM['Description'].AsString := 'Each';
  DATA_UOM.Post;
  Value := DATA_UOM.RecordCount;
end;
```

### Usage

`DATA_UOM` provides the friendly dataset conventionally used for VxData unit-of-measure reference data.

**Conventional VxData context**

The current `Uom` table is application/type scoped and distinguishes the integration/application `Code` from the standard or external `UomCode`. It also stores description, validity and audit data.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_UOM` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

Use an explicit product/UOM mapping or configured conversion contract when quantities change basis.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_ProductUom`](DATA_ProductUom.md) documents the independent product-specific conversion/packaging workspace.

### Additional AI Info

The worked record uses `Num`, `Code`, `UomCode`. Before generating the same field access on `DATA_UOM`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
