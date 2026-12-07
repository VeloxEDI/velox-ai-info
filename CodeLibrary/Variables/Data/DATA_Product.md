---
title: "DATA_Product"
description: "Provides the friendly dataset conventionally used for VxData product-master working data."
sidebar_position: 59
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - product
---

```Delphi
DATA_Product: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Product, ['Code,string,100', 'Description,string,100', 'Uom,string,20', 'UomUnits,integer']);
  if not DATA_Product.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Product.Append;
  DATA_Product['Code'].AsString := 'PRODUCT-001';
  DATA_Product['Description'].AsString := 'Example Product';
  DATA_Product['Uom'].AsString := 'EA';
  DATA_Product['UomUnits'].AsInteger := 1;
  DATA_Product.Post;
  Value := DATA_Product.RecordCount;
end;
```

### Usage

`DATA_Product` provides the friendly dataset conventionally used for VxData product-master working data.

**Conventional VxData context**

The current `Product` table contains application/owner scope; codes, GTINs and descriptions; activity/status and availability; UOM and dimensions; stock/batch/serial/expiry/catch-weight flags; temperature/freight and high-precision unit price/cost; validity/synchronisation, hash and audit fields. Current helpers explicitly query it by application, code, number or party-specific `Product_Party` mapping.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

A product row does not prove stock availability, ownership or that partner codes match. Check application/owner scope and use `DATA_ProductQty`, UOM and party mappings explicitly where needed.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Product` is the friendly dataset conventionally used while resolving or mapping a product master. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_ProductQty`](DATA_ProductQty.md) is an independent product/location quantity dataset.

### Additional AI Info

The worked record uses `Code`, `Description`, `Uom`. Before generating the same field access on `DATA_Product`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
