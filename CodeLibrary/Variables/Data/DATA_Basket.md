---
title: "DATA_Basket"
description: "Provides an alternate basket name for the exact same special-purpose dataset object as DATA_Category."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - basket
---

```Delphi
DATA_Basket: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Category, ['Code,string,100', 'Description,string,255']);
  if not DATA_Category.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Category.Append;
  DATA_Category['Code'].AsString := 'GROUP-001';
  DATA_Category['Description'].AsString := 'Sample group';
  DATA_Category.Post;
  Value := DATA_Basket.RecordCount;
end;
```

### Usage

`DATA_Basket` provides an alternate basket name for the exact same special-purpose dataset object as DATA_Category.

**Conventional VxData context**

`DATA_Basket` is another name for `DATA_Category`, and this dataset is not linked to a standard Velox Data table. Use it only as a reusable in-memory or query container with an explicitly created or loaded schema. Neither name guarantees a Category or Basket record model or persistence path. Error messages can refer to `DATA_Category`.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Because `DATA_Basket` and `DATA_Category` share object identity, a query, `CreateData`, `Close`, cursor move, filter or edit through either name immediately changes the other. Choose one name consistently within a script to make ownership and intent clear.

### Additional Technical Info

`DATA_Basket` is an alternate basket-oriented name for the current action's `DATA_Category` object. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Category`](DATA_Category.md) is the primary friendly name for this object.

### Additional AI Info

When tracing a changed row or cursor in `DATA_Basket`, include [DATA_Category](DATA_Category.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
