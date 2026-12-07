---
title: "DATA_Supplier"
description: "Provides the friendly dataset conventionally used for supplier Party master and partner-code mapping working data."
sidebar_position: 80
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - supplier
---

```Delphi
DATA_Supplier: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Supplier, ['Code,string,100', 'Name,string,100', 'TypeNum,integer']);
  if not DATA_Supplier.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Supplier.Append;
  DATA_Supplier['Code'].AsString := 'SUPPLIER-001';
  DATA_Supplier['Name'].AsString := 'Example Supplier';
  DATA_Supplier['TypeNum'].AsInteger := 2;
  DATA_Supplier.Post;
  Value := DATA_Supplier.RecordCount;
end;
```

### Usage

`DATA_Supplier` provides the friendly dataset conventionally used for supplier Party master and partner-code mapping working data.

**Conventional VxData context**

Current helpers load `Party` master rows for party type 2. `Party_Supplier` separately maps partner, supplier `PartyNum` and `TheirCode`; it is a partner-specific cross-reference rather than the complete supplier.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

A supplier row is data, not proof of authority, credit state or product relationship. Preserve application/partner context and distinguish supplier code from partner-specific `TheirCode`.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Supplier` is the friendly dataset conventionally used while resolving or mapping a supplier party. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Code`, `Name`, `TypeNum`. Before generating the same field access on `DATA_Supplier`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
