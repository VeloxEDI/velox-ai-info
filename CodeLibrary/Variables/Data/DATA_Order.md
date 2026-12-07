---
title: "DATA_Order"
description: "Provides the friendly dataset conventionally used for order-header working data."
sidebar_position: 44
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - order
---

```Delphi
DATA_Order: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Order, ['Code,string,100', 'OrderNo,string,50', 'CurrencyCode,string,3', 'TranTotal,double']);
  if not DATA_Order.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Order.Append;
  DATA_Order['Code'].AsString := 'ORDER-001';
  DATA_Order['OrderNo'].AsString := 'EXAMPLE-001';
  DATA_Order['CurrencyCode'].AsString := 'NZD';
  DATA_Order['TranTotal'].AsFloat := 125.5;
  DATA_Order.Post;
  Value := DATA_Order.RecordCount;
end;
```

### Usage

`DATA_Order` provides the friendly dataset conventionally used for order-header working data.

**Conventional VxData context**

The current `Order_Hdr` table contains partner/application/type/status and party references, transaction and delivery dates, order/job/booking identifiers, ship-from/contact details, currency and high-precision totals, verification, revision/status, hashes and audit dates. Consignees, lines, events and issues are separate tables and client objects.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

`DATA_PO` and the later `DATA_SO` are exact aliases. The alias name does not set `TypeNum`, validate purchase/sales direction or isolate cursor state. Transaction totals and dates require an explicit business and precision contract.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Order` is the friendly dataset conventionally used for order header data. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_PO`](DATA_PO.md) is a purchase-order name for this exact object.
- [`DATA_OrderLine`](DATA_OrderLine.md) is an independent line dataset.

### Additional AI Info

When tracing a changed row or cursor in `DATA_Order`, include [DATA_PO](DATA_PO.md) and [DATA_SO](DATA_SO.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
