---
title: "DATA_Consignor"
description: "Provides the friendly dataset conventionally used for consignor Party master and parent-specific code mapping data."
sidebar_position: 24
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - consignor
---

```Delphi
DATA_Consignor: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Consignor, ['Code,string,100', 'Name,string,100', 'TypeNum,integer']);
  if not DATA_Consignor.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Consignor.Append;
  DATA_Consignor['Code'].AsString := 'CONSIGNOR-001';
  DATA_Consignor['Name'].AsString := 'Example Consignor';
  DATA_Consignor['TypeNum'].AsInteger := 3;
  DATA_Consignor.Post;
  Value := DATA_Consignor.RecordCount;
end;
```

### Usage

`DATA_Consignor` provides the friendly dataset conventionally used for consignor Party master and parent-specific code mapping data.

**Conventional VxData context**

Current helper functions load `Party` master rows for party type 3. `Party_Consignor` separately relates a parent customer or supplier (`ParentNum`) and a consignor `PartyNum` to `TheirCode`; its uniqueness is parent/party/code specific. The variable can hold either shape only through an explicit query or schema.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

`DATA_CustomerShip` is an exact alias of this object despite its customer-oriented name. A query, close, filter, cursor movement or edit through either identifier immediately affects the other.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Consignor` is the friendly dataset conventionally used while resolving or mapping a consignor party. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_CustomerShip`](DATA_CustomerShip.md) is the exact compatibility alias for this object.

### Additional AI Info

When tracing a changed row or cursor in `DATA_Consignor`, include [DATA_CustomerShip](DATA_CustomerShip.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
