---
title: "DATA_Country"
description: "Provides the friendly dataset conventionally used for country reference working data."
sidebar_position: 27
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - country
---

```Delphi
DATA_Country: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Country, ['Code2,string,2', 'Code3,string,3', 'Country,string,200']);
  if not DATA_Country.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Country.Append;
  DATA_Country['Code2'].AsString := 'NZ';
  DATA_Country['Code3'].AsString := 'NZL';
  DATA_Country['Country'].AsString := 'New Zealand';
  DATA_Country.Post;
  Value := DATA_Country.RecordCount;
end;
```

### Usage

`DATA_Country` provides the friendly dataset conventionally used for country reference working data.

**Conventional VxData context**

The current `Country` table is keyed by `Num`/`Id`, is optionally scoped by `AppNum`, and contains general `Code`, two-character `Code2`, three-character `Code3`, display `Country`, `SyncHolidays` and audit fields. Product helpers explicitly query it by application/code or number. This variable neither chooses which code standard applies nor loads a country automatically.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Do not assume `Code`, `Code2` and `Code3` are interchangeable. Preserve the expected code system in the flow contract and use the application scope where the query requires it.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Country` is the friendly dataset conventionally used for country-code reference data. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Code2`, `Code3`, `Country`. Before generating the same field access on `DATA_Country`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
