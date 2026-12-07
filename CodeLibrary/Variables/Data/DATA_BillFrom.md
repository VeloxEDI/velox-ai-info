---
title: "DATA_BillFrom"
description: "Provides the independent friendly dataset conventionally used for bill-from party-role working data."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - bill-from
---

```Delphi
DATA_BillFrom: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_BillFrom, ['Code,string,100', 'Name,string,100']);
  if not DATA_BillFrom.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_BillFrom.Append;
  DATA_BillFrom['Code'].AsString := 'BILLFROM-001';
  DATA_BillFrom['Name'].AsString := 'Sample bill-from party';
  DATA_BillFrom.Post;
  Value := DATA_BillFrom.RecordCount;
end;
```

### Usage

`DATA_BillFrom` provides the independent friendly dataset conventionally used for bill-from party-role working data.

**Conventional VxData context**

Velox assigns no fixed table to this role-oriented name. Base transaction schemas often store a `BillFromNum` that references `Party`, but which transaction, party role/code table, address fields or joins are appropriate depends on the explicit query/map. `DATA_BillFrom` is a different object from `DATA_BillTo`.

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

`DATA_BillFrom` is an independent friendly dataset conventionally used for bill-from party or account data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_BillTo`](DATA_BillTo.md) is the distinct opposite billing-role container.

### Additional AI Info

The worked record uses `Code`, `Name`. Before generating the same field access on `DATA_BillFrom`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
