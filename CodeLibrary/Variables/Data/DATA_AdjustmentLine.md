---
title: "DATA_AdjustmentLine"
description: "Provides the friendly dataset conventionally used for inventory adjustment line working data."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - adjustment-line
---

```Delphi
DATA_AdjustmentLine: TvxClientDataSet
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  CreateData(DATA_AdjustmentLine, ['ProductCode,string,100', 'BatchCode,string,50', 'Qty,double']);
  if not DATA_AdjustmentLine.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_AdjustmentLine.Append;
  DATA_AdjustmentLine['ProductCode'].AsString := 'ITEM-001';
  DATA_AdjustmentLine['Qty'].AsFloat := 2.5;
  DATA_AdjustmentLine.Post;
  Value := DATA_AdjustmentLine.RecordCount;
end;
```

### Usage

`DATA_AdjustmentLine` provides the friendly dataset conventionally used for inventory adjustment line working data.

**Conventional VxData context**

The current VxData line convention is `Adjustment_Line`, whose `AdjustmentHdrNum` relates a line to `Adjustment_Hdr`; product, batch/status, UOM, quantity, hashes and audit columns are line attributes. `DATA_AdjustmentLine` is a separate object from the header dataset, so filtering/populating the matching lines and preserving their key relationship is explicit work.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.
- The mutable dataset and cursor are not thread-safe. Do not hand the reference to asynchronous work or let nested code reposition it without an explicit contract.

**Alias and naming cautions**

The friendly suffix communicates intended use only. It does not validate record type, authenticate a party/application, enforce foreign keys or protect the dataset from being reused for unrelated data.

### Additional Technical Info
`DATA_AdjustmentLine` is the friendly dataset conventionally used for inventory-adjustment line data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

**Runtime binding and identity**

Velox constructs the object with the action and binds `DATA_AdjustmentLine` to `TvxActionMan.FData35`. Its diagnostic dataset name is `DATA_AdjustmentLine`.

The dataset begins inactive and without fields. `CreateData`, the Data query helpers and load methods can each replace its current schema/records. All scripts using this action see the same live cursor, filters, indexes and edits until the dataset is closed or repopulated.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Adjustment`](DATA_Adjustment.md) is the distinct header working dataset.

**External references**

- [Embarcadero DocWiki: `TClientDataSet`](https://docwiki.embarcadero.com/Libraries/Athens/en/Datasnap.DBClient.TClientDataSet) documents the inherited Delphi in-memory dataset.
- [Embarcadero DocWiki: `TDataSet`](https://docwiki.embarcadero.com/Libraries/Athens/en/Data.DB.TDataSet) documents the inherited cursor/edit model.
- [Free Pascal: `TDataSet`](https://www.freepascal.org/docs-html/fcl/db/tdataset.html) provides compatibility context; Velox uses Delphi and its own descendant.

<small>Created 2026-07-15</small>
