---
title: "DATA_OrderLineConsignee"
description: "Provides the friendly dataset conventionally used for order-line consignee allocation working data."
sidebar_position: 48
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - line-consignee
---

```Delphi
DATA_OrderLineConsignee: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_OrderLineConsignee, ['OrderHdrNum,integer', 'OrderLineNum,integer', 'Code,string,100', 'Qty,double']);
  if not DATA_OrderLineConsignee.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_OrderLineConsignee.Append;
  DATA_OrderLineConsignee['OrderHdrNum'].AsInteger := 1001;
  DATA_OrderLineConsignee['OrderLineNum'].AsInteger := 2001;
  DATA_OrderLineConsignee['Code'].AsString := 'ALLOC-001';
  DATA_OrderLineConsignee['Qty'].AsFloat := 2;
  DATA_OrderLineConsignee.Post;
  Value := DATA_OrderLineConsignee.RecordCount;
end;
```

### Usage

`DATA_OrderLineConsignee` provides the friendly dataset conventionally used for order-line consignee allocation working data.

**Conventional VxData context**

The current `Order_Line_Consignee` table requires both `OrderHdrNum` and `OrderLineNum`, can reference a consignee Party, and records code, quantity, revision/status, hash and audit fields. Neither required relationship is populated or enforced by this variable itself.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Header, line and consignee cursors are independent. Use explicit keys instead of relying on their current positions, and validate that allocated quantities reconcile under the intended precision rules.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_OrderLineConsignee` is the friendly dataset conventionally used to allocate order-line quantity to consignees. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_OrderConsignee`](DATA_OrderConsignee.md) holds order-level consignee rows.
- [`DATA_OrderLine`](DATA_OrderLine.md) is the independent line dataset.

### Additional AI Info

The worked record uses `OrderHdrNum`, `OrderLineNum`, `Code`. Before generating the same field access on `DATA_OrderLineConsignee`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
