---
title: "DATA_Adjustment"
description: "Provides the friendly dataset conventionally used for inventory adjustment header working data."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - adjustment
---

```Delphi
DATA_Adjustment: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Adjustment, ['Code,string,100', 'AdjustmentType,string,100', 'TranDate,datetime']);
  if not DATA_Adjustment.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Adjustment.Append;
  DATA_Adjustment['Code'].AsString := 'ADJ-001';
  DATA_Adjustment['AdjustmentType'].AsString := 'COUNT';
  DATA_Adjustment.Post;
  Value := DATA_Adjustment.RecordCount;
end;
```

### Usage

`DATA_Adjustment` provides the friendly dataset conventionally used for inventory adjustment header working data.

**Conventional VxData context**

The current VxData header convention is `Adjustment_Hdr`. It holds transaction identity, partner/application/source and party references, adjustment type/reason, dates, status and hashes. Lines are stored separately in `Adjustment_Line`; events and issues are also separate tables. This variable does not create any of those joins or foreign keys.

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

`DATA_Adjustment` is the friendly dataset conventionally used for inventory-adjustment header data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_AdjustmentLine`](DATA_AdjustmentLine.md) is the distinct line working dataset.

### Additional AI Info

The worked record uses `Code`, `AdjustmentType`. Before generating the same field access on `DATA_Adjustment`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
