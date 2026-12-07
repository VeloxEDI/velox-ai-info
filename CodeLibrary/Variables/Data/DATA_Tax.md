---
title: "DATA_Tax"
description: "Provides the friendly dataset conventionally used for application-scoped tax reference working data."
sidebar_position: 81
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - tax
---

```Delphi
DATA_Tax: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Tax, ['Code,string,100', 'TaxCode,string,100', 'Description,string,100', 'TaxRate,double']);
  if not DATA_Tax.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Tax.Append;
  DATA_Tax['Code'].AsString := 'TAX-001';
  DATA_Tax['TaxCode'].AsString := 'GST';
  DATA_Tax['Description'].AsString := 'Example tax';
  DATA_Tax['TaxRate'].AsFloat := 0.15;
  DATA_Tax.Post;
  Value := DATA_Tax.RecordCount;
end;
```

### Usage

`DATA_Tax` provides the friendly dataset conventionally used for application-scoped tax reference working data.

**Conventional VxData context**

The current `Tax` table contains application scope, application `Code`, tax-system `TaxCode`, description, decimal tax rate, customer/supplier applicability flags and audit fields. Current helpers explicitly query by code, tax code or number.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

`Code` and `TaxCode` can differ. A stored rate or applicability flag is not tax or legal advice and does not determine transaction rounding, inclusivity, jurisdiction or effective dates; those require the configured business contract.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Tax` is the friendly dataset conventionally used while resolving a tax definition. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Code`, `TaxCode`, `Description`. Before generating the same field access on `DATA_Tax`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
