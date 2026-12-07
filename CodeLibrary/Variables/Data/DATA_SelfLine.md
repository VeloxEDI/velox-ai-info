---
title: "DATA_SelfLine"
description: "Provides an independent general-purpose line workspace associated by convention with DATA_Self."
sidebar_position: 69
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - self-line
---

```Delphi
DATA_SelfLine: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_SelfLine, ['ParentCode,string,100', 'LineNo,integer', 'Description,string,200']);
  if not DATA_SelfLine.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_SelfLine.Append;
  DATA_SelfLine['ParentCode'].AsString := 'SELF-001';
  DATA_SelfLine['LineNo'].AsInteger := 1;
  DATA_SelfLine['Description'].AsString := 'Fictional line';
  DATA_SelfLine.Post;
  Value := DATA_SelfLine.RecordCount;
end;
```

### Usage

`DATA_SelfLine` provides an independent general-purpose line workspace associated by convention with DATA_Self.

**Naming boundary**

The name supplies no parent key, table, schema, master/detail link or cursor synchronisation. Any relationship to `DATA_Self` must be created by the flow's explicit fields, query or processing loop.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Moving `DATA_Self` never positions this dataset and closing either one does not close the other. Preserve a stable parent key when multiple header rows or nested calls are possible.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_SelfLine` is an independent dataset conventionally used for line rows related to a flow-defined `DATA_Self` entity. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Self`](DATA_Self.md) is a separate conventionally related workspace.

### Additional AI Info

The worked record uses `ParentCode`, `LineNo`, `Description`. Before generating the same field access on `DATA_SelfLine`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
