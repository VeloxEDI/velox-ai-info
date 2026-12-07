---
title: "DATA_SO"
description: "Provides a sales-order-oriented alias for the exact same live dataset object as DATA_Order and DATA_PO."
sidebar_position: 77
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - sales-order
---

```Delphi
DATA_SO: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Order, ['Code,string,100', 'OrderNo,string,50']);
  if not DATA_Order.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Order.Append;
  DATA_Order['Code'].AsString := 'SO-001';
  DATA_Order['OrderNo'].AsString := 'EXAMPLE-SO-001';
  DATA_Order.Post;
  Value := DATA_SO.RecordCount;
end;
```

### Usage

`DATA_SO` provides a sales-order-oriented alias for the exact same live dataset object as DATA_Order and DATA_PO.

**Alias and conventional context**

The shared object conventionally holds `Order_Hdr` rows. This alias does not set or validate order type, copy a row or isolate state from the primary and purchase-order names.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Every schema/query/filter/cursor/edit/close effect is shared with `DATA_Order` and `DATA_PO`. Check the actual order type rather than relying on the `SO` spelling.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_SO` is a compatibility name for the exact live dataset exposed as `DATA_Order` and `DATA_PO`; it is not a sales-order-specific object. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

The object is constructed once with diagnostic dataset name `DATA_Order`; lower-level errors or logs can therefore use the primary name.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Order`](DATA_Order.md) is the primary name and [`DATA_PO`](DATA_PO.md) another alias.

### Additional AI Info

When tracing a changed row or cursor in `DATA_SO`, include [DATA_Order](DATA_Order.md) and [DATA_PO](DATA_PO.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
