---
title: "DATA_Partner"
description: "Provides the friendly dataset conventionally used for Velox partner-configuration working data."
sidebar_position: 51
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - partner
---

```Delphi
DATA_Partner: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Partner, ['Num,integer', 'Code,string,100', 'Description,string,100']);
  if not DATA_Partner.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Partner.Append;
  DATA_Partner['Num'].AsInteger := 1001;
  DATA_Partner['Code'].AsString := 'PARTNER-001';
  DATA_Partner['Description'].AsString := 'Example Partner';
  DATA_Partner.Post;
  Value := DATA_Partner.RecordCount;
end;
```

### Usage

`DATA_Partner` provides the friendly dataset conventionally used for Velox partner-configuration working data.

**Conventional VxData context**

The current `Partner` table has an identity number, required code, description, their/our GLNs and our code, plus flags controlling application-code lookup and order-derived partner assignment. Current helpers explicitly query it by code or number and may use partner 1 as a configured default convention.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Partner identifiers and lookup flags are configuration data, not authentication or authorisation. A loaded record does not prove that the current interface, party or application relationship is valid.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Partner` is the friendly dataset conventionally used while resolving or inspecting a Velox trading partner definition. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Num`, `Code`, `Description`. Before generating the same field access on `DATA_Partner`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
