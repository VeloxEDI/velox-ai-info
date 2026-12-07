---
title: "DATA_City"
description: "Provides the friendly dataset conventionally used for city reference and geographic mapping working data."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - city
---

```Delphi
DATA_City: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_City, ['Code,string,100', 'City,string,100', 'RegionNum,integer']);
  if not DATA_City.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_City.Append;
  DATA_City['Code'].AsString := 'CITY-001';
  DATA_City['City'].AsString := 'Example City';
  DATA_City.Post;
  Value := DATA_City.RecordCount;
end;
```

### Usage

`DATA_City` provides the friendly dataset conventionally used for city reference and geographic mapping working data.

**Conventional VxData context**

The current VxData `City` table is keyed by `Num`/`Id`, can be scoped by `AppNum`, relates optionally to `Region` and `Zone`, and contains `Code`, `City`, hash and audit fields. Those relationships are database foreign keys only when the actual query/table supplies them; this variable does not auto-join geographic data.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

The friendly suffix communicates intended use only. It does not validate record type, authenticate a party/application, enforce foreign keys or protect the dataset from being reused for unrelated data.

### Additional Technical Info

`DATA_City` is the friendly dataset conventionally used for city reference data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Address`](DATA_Address.md) is a separate address working dataset.
- `DATA_Region` and `DATA_Zone` are separate friendly datasets documented later.

### Additional AI Info

The worked record uses `Code`, `City`. Before generating the same field access on `DATA_City`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
