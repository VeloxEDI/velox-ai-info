---
title: "DATA_SOL"
description: "Provides a sales-order-line-oriented alias for the exact same live dataset object as DATA_OrderLine and DATA_POL."
sidebar_position: 78
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - sales-order-line
---

```Delphi
DATA_SOL: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_OrderLine, ['LineNo,integer', 'ProductCode,string,100', 'Qty,double']);
  if not DATA_OrderLine.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_OrderLine.Append;
  DATA_OrderLine['LineNo'].AsInteger := 1;
  DATA_OrderLine['ProductCode'].AsString := 'PRODUCT-001';
  DATA_OrderLine['Qty'].AsFloat := 2;
  DATA_OrderLine.Post;
  Value := DATA_SOL.RecordCount;
end;
```

### Usage

`DATA_SOL` provides a sales-order-line-oriented alias for the exact same live dataset object as DATA_OrderLine and DATA_POL.

**Alias and conventional context**

The shared object conventionally holds `Order_Line` rows. This alias does not validate the parent order type, copy the line or link its cursor to the SO header alias.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

All state is shared with `DATA_OrderLine` and `DATA_POL`. The header aliases use a different object, so relate them with explicit keys rather than cursor position.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_SOL` is a compatibility name for the exact live dataset exposed as `DATA_OrderLine` and `DATA_POL`; it is not a separate sales-order-line object. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

The object is constructed once with diagnostic dataset name `DATA_OrderLine`; lower-level errors or logs can therefore use the primary name.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_OrderLine`](DATA_OrderLine.md) is the primary name and [`DATA_POL`](DATA_POL.md) another alias.
- [`DATA_SO`](DATA_SO.md) is a header alias and therefore a different object.

### Additional AI Info

When tracing a changed row or cursor in `DATA_SOL`, include [DATA_OrderLine](DATA_OrderLine.md) and [DATA_POL](DATA_POL.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
