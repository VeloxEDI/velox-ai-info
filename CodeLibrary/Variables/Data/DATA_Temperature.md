---
title: "DATA_Temperature"
description: "Provides the friendly dataset conventionally used for VxData temperature-reference working data."
sidebar_position: 83
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - temperature
---

```Delphi
DATA_Temperature: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Temperature, ['Num,integer', 'Description,string,100', 'DefaultTemp,double']);
  if not DATA_Temperature.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Temperature.Append;
  DATA_Temperature['Num'].AsInteger := 1;
  DATA_Temperature['Description'].AsString := 'Example controlled range';
  DATA_Temperature['DefaultTemp'].AsFloat := 4.0;
  DATA_Temperature.Post;
  Value := DATA_Temperature.RecordCount;
end;
```

### Usage

`DATA_Temperature` provides the friendly dataset conventionally used for VxData temperature-reference working data.

**Conventional VxData context**

The current `Temperature` reference contains its numeric key, description and `DefaultTemp` stored as decimal(3,1). The base schema does not declare a temperature unit, lower/upper range, tolerance or regulatory meaning.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_Temperature` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

Do not infer Celsius, Fahrenheit, a permitted transport range or a monitoring result from `DefaultTemp`. Establish the configured business/unit convention and validate precision before using it in a flow.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Num`, `Description`, `DefaultTemp`. Before generating the same field access on `DATA_Temperature`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
