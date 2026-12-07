---
title: "DATA_Remittance"
description: "Provides the friendly dataset conventionally used for remittance-header working data."
sidebar_position: 65
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - remittance
---

```Delphi
DATA_Remittance: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Remittance, ['Code,string,100', 'RemittanceNo,string,50', 'CurrencyCode,string,3', 'TranTotal,double']);
  if not DATA_Remittance.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Remittance.Append;
  DATA_Remittance['Code'].AsString := 'REMIT-001';
  DATA_Remittance['RemittanceNo'].AsString := 'EXAMPLE-001';
  DATA_Remittance['CurrencyCode'].AsString := 'NZD';
  DATA_Remittance['TranTotal'].AsFloat := 100;
  DATA_Remittance.Post;
  Value := DATA_Remittance.RecordCount;
end;
```

### Usage

`DATA_Remittance` provides the friendly dataset conventionally used for remittance-header working data.

**Conventional VxData context**

The current `Remittance_Hdr` table contains interchange/partner/application/type and billing-party references; transaction/remittance identifiers and date; billing/contact details; currency and high-precision totals; status, hashes and audit dates. Lines are stored separately.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

The dataset does not prove payment, settlement or reconciliation and does not load lines. Currency, rounding and sign conventions must be defined by the message and persistence workflow.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Remittance` is the friendly dataset conventionally used for remittance header data. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_RemittanceLine`](DATA_RemittanceLine.md) is the independent line dataset.

### Additional AI Info

The worked record uses `Code`, `RemittanceNo`, `CurrencyCode`. Before generating the same field access on `DATA_Remittance`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
