---
title: "DATA_Branch"
description: "Provides an alternate branch name for the exact same dataset object as DATA_Location."
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - branch
---

```Delphi
DATA_Branch: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Location, ['TheirCode,string,255', 'PartyNum,integer']);
  if not DATA_Location.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Location.Append;
  DATA_Location['TheirCode'].AsString := 'BRANCH-001';
  DATA_Location['PartyNum'].AsInteger := 201;
  DATA_Location.Post;
  Value := DATA_Branch.RecordCount;
end;
```

### Usage

`DATA_Branch` provides an alternate branch name for the exact same dataset object as DATA_Location.

**Conventional VxData context**

`DATA_Branch` and `DATA_Location` are two names for the same dataset, so changes and cursor movement through either name affect the other. Error messages can refer to `DATA_Location`. In the usual VxData model, `Party_Location` maps partner-specific `TheirCode` values to a party; it is not automatically the complete branch or party master. Add any required master-data join explicitly.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Because `DATA_Branch` and `DATA_Location` share object identity, a query, `CreateData`, `Close`, cursor move, filter or edit through either name immediately changes the other. Choose one name consistently within a script to make ownership and intent clear.

### Additional Technical Info

`DATA_Branch` is an alternate branch-oriented name for the current action's `DATA_Location` object. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Location`](DATA_Location.md) is the primary friendly name for this object.

### Additional AI Info

When tracing a changed row or cursor in `DATA_Branch`, include [DATA_Location](DATA_Location.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
