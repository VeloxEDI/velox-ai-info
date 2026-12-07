---
title: "DATA_OrderLineBatch"
description: "Provides the friendly dataset conventionally used for order-line batch allocation working data."
sidebar_position: 47
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - batch
---

```Delphi
DATA_OrderLineBatch: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_OrderLineBatch, ['OrderLineNum,integer', 'BatchCode,string,50', 'BatchExpiry,date', 'Qty,double']);
  if not DATA_OrderLineBatch.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_OrderLineBatch.Append;
  DATA_OrderLineBatch['OrderLineNum'].AsInteger := 1001;
  DATA_OrderLineBatch['BatchCode'].AsString := 'BATCH-001';
  DATA_OrderLineBatch['BatchExpiry'].AsDateTime := EncodeDate(2027, 12, 31);
  DATA_OrderLineBatch['Qty'].AsFloat := 2;
  DATA_OrderLineBatch.Post;
  Value := DATA_OrderLineBatch.RecordCount;
end;
```

### Usage

`DATA_OrderLineBatch` provides the friendly dataset conventionally used for order-line batch allocation working data.

**Conventional VxData context**

The current `Order_Line_Batch` table requires `OrderLineNum` and records batch code, expiry, quantity, revision/status, hash and audit fields. This client object does not automatically follow the current `DATA_OrderLine` record or enforce that foreign key.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Batch codes can repeat across products, owners or locations. Preserve the line/product context and treat expiry as a date value under the flow's explicit date policy.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_OrderLineBatch` is the friendly dataset conventionally used for batch allocations belonging to order lines. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_OrderLine`](DATA_OrderLine.md) is the independent parent-line dataset.

### Additional AI Info

The worked record uses `OrderLineNum`, `BatchCode`, `BatchExpiry`. Before generating the same field access on `DATA_OrderLineBatch`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
