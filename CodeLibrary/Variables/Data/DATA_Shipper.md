---
title: "DATA_Shipper"
description: "Provides the friendly dataset conventionally used for shipper Party master and partner-code mapping data."
sidebar_position: 76
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - shipper
---

```Delphi
DATA_Shipper: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Shipper, ['Code,string,100', 'Name,string,100', 'TypeNum,integer']);
  if not DATA_Shipper.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Shipper.Append;
  DATA_Shipper['Code'].AsString := 'SHIPPER-001';
  DATA_Shipper['Name'].AsString := 'Example Shipper';
  DATA_Shipper['TypeNum'].AsInteger := 7;
  DATA_Shipper.Post;
  Value := DATA_Shipper.RecordCount;
end;
```

### Usage

`DATA_Shipper` provides the friendly dataset conventionally used for shipper Party master and partner-code mapping data.

**Conventional VxData context**

Current helpers load `Party` master rows for party type 7. `Party_Shipper` separately maps partner and `TheirCode` to a shipper `PartyNum`; it is a relationship row, not the complete shipper.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

A shipper row is not automatically the consignor, carrier or authorised party for the transaction. Preserve application/partner scope and distinguish Party master from mapping shape.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Shipper` is the friendly dataset conventionally used while resolving or mapping a shipper party. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Code`, `Name`, `TypeNum`. Before generating the same field access on `DATA_Shipper`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
