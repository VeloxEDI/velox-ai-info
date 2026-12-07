---
title: "DATA_Self"
description: "Provides the primary general-purpose Self dataset workspace for a flow-defined current entity."
sidebar_position: 67
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - self
---

```Delphi
DATA_Self: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Self, ['Code,string,100', 'Description,string,200']);
  if not DATA_Self.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Self.Append;
  DATA_Self['Code'].AsString := 'SELF-001';
  DATA_Self['Description'].AsString := 'Primary fictional entity';
  DATA_Self.Post;
  Value := DATA_Self.RecordCount;
end;
```

### Usage

`DATA_Self` provides the primary general-purpose Self dataset workspace for a flow-defined current entity.

**Naming boundary**

Velox assigns only the diagnostic name `DATA_Self`; it does not bind this object to the current map row, Source, Dest, a database table or any specific business entity. The calling configuration defines what “self” means.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

`DATA_Self2`, `DATA_SelfLine` and `DATA_SelfLine2` are separate objects, not aliases or automatically related cursors. Use explicit keys when coordinating them.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Self` is an independent general-purpose dataset commonly used for the flow's own primary working entity. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Self2`](DATA_Self2.md), [`DATA_SelfLine`](DATA_SelfLine.md) and [`DATA_SelfLine2`](DATA_SelfLine2.md) are independent workspaces.

### Additional AI Info

The worked record uses `Code`, `Description`. Before generating the same field access on `DATA_Self`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
