---
title: "DATA_Release"
description: "Provides a general friendly dataset for explicitly structured release working data."
sidebar_position: 64
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - release
---

```Delphi
DATA_Release: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Release, ['ReleaseNo,string,100', 'ReleaseType,string,50', 'Description,string,200']);
  if not DATA_Release.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Release.Append;
  DATA_Release['ReleaseNo'].AsString := 'RELEASE-001';
  DATA_Release['ReleaseType'].AsString := 'Example';
  DATA_Release['Description'].AsString := 'Fictional release instruction';
  DATA_Release.Post;
  Value := DATA_Release.RecordCount;
end;
```

### Usage

`DATA_Release` provides a general friendly dataset for explicitly structured release working data.

**Naming boundary**

Release numbers and release state appear in specialised transaction contexts, but the current base schema has no universal `Release` table bound to this variable. The name does not select a transport, stock, order or customer release model.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Define what is being released, by whom, under which application/partner and whether the value is an instruction, identifier or status. A client row does not perform or authorise a release.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Release` is a general friendly dataset for release references or instructions defined by the current flow. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `ReleaseNo`, `ReleaseType`, `Description`. Before generating the same field access on `DATA_Release`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
