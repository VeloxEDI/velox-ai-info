---
title: "DATA_Price"
description: "Provides the friendly dataset conventionally used for product-price and price-level working data."
sidebar_position: 58
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - price
---

```Delphi
DATA_Price: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Price, ['ProductNum,integer', 'PriceLevelNum,integer', 'UnitPrice,double']);
  if not DATA_Price.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Price.Append;
  DATA_Price['ProductNum'].AsInteger := 1001;
  DATA_Price['PriceLevelNum'].AsInteger := 1;
  DATA_Price['UnitPrice'].AsFloat := 12.5;
  DATA_Price.Post;
  Value := DATA_Price.RecordCount;
end;
```

### Usage

`DATA_Price` provides the friendly dataset conventionally used for product-price and price-level working data.

**Conventional VxData context**

The current `Product_Price` table relates product, required price level and optional UOM type to a high-precision unit price. `Price_Level` separately holds application-scoped code and description. An explicit query determines whether this dataset contains a price row, level row or joined projection.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Do not confuse `PriceLevelNum` with the price itself. Currency, effective dates, tax and rounding are not supplied by this variable name; the current base price table does not by itself express all of those concepts.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Price` is the friendly dataset conventionally used for product pricing rows or related price-level lookups. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `ProductNum`, `PriceLevelNum`, `UnitPrice`. Before generating the same field access on `DATA_Price`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
