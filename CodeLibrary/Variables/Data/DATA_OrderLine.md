---
title: "DATA_OrderLine"
description: "Provides the friendly dataset conventionally used for order-line working data."
sidebar_position: 46
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - order-line
---

```Delphi
DATA_OrderLine: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_OrderLine, ['LineNo,integer', 'ProductCode,string,100', 'Qty,double', 'UnitPrice,double']);
  if not DATA_OrderLine.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_OrderLine.Append;
  DATA_OrderLine['LineNo'].AsInteger := 1;
  DATA_OrderLine['ProductCode'].AsString := 'PRODUCT-001';
  DATA_OrderLine['Qty'].AsFloat := 2;
  DATA_OrderLine['UnitPrice'].AsFloat := 10.25;
  DATA_OrderLine.Post;
  Value := DATA_OrderLine.RecordCount;
end;
```

### Usage

`DATA_OrderLine` provides the friendly dataset conventionally used for order-line working data.

**Conventional VxData context**

The current `Order_Line` table requires `OrderHdrNum` and can reference status, location and product. It contains line/product identifiers, batch/serial and UOM values, quantities/weight/cubic, discounts, tax and high-precision price/total families, notes, revision/status, hash and audit fields. Batch, serial and consignee allocations are separate tables.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

`DATA_POL` and the later `DATA_SOL` are exact aliases. Quantity and monetary precision is determined by the actual fields; do not assume a `double` scratch example reproduces database decimal scale.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_OrderLine` is the friendly dataset conventionally used for order line data. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_POL`](DATA_POL.md) is a purchase-order-line name for this exact object.
- [`DATA_Order`](DATA_Order.md) is the independent header dataset.

### Additional AI Info

When tracing a changed row or cursor in `DATA_OrderLine`, include [DATA_POL](DATA_POL.md) and [DATA_SOL](DATA_SOL.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
