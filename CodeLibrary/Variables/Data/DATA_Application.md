---
title: "DATA_Application"
description: "Provides the friendly dataset conventionally used for VxData application and default-setting working data."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - application
---

```Delphi
DATA_Application: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Application, ['Code,string,100', 'Description,string,100']);
  if not DATA_Application.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Application.Append;
  DATA_Application['Code'].AsString := 'SAMPLE-APP';
  DATA_Application['Description'].AsString := 'Sample application';
  DATA_Application.Post;
  Value := DATA_Application.RecordCount;
end;
```

### Usage

`DATA_Application` provides the friendly dataset conventionally used for VxData application and default-setting working data.

**Conventional VxData context**

The current VxData `Application` table contains identity, code/description, default company/carrier/location/product/shipment/tax references and host/database metadata. These are configuration values, not authentication or authorisation proof. The alternate public name `DATA_Host` is bound to this exact same object.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL/file effects belong to the function used to populate or persist it.
- After `CreateData`, check `Active` before appending a row. A definition error is logged and the previous contents may already be gone.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

The friendly suffix communicates intended use only. It does not validate record type, authenticate a party/application, enforce foreign keys or protect the dataset from being reused for unrelated data.

### Additional Technical Info

`DATA_Application` is the friendly dataset conventionally used for application/reference data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- `DATA_Host` is an exact alias documented later in this group.

### Additional AI Info

When tracing a changed row or cursor in `DATA_Application`, include [DATA_Host](DATA_Host.md) in the search. These names resolve to the same working dataset. Loading new records or moving the cursor through one name changes what the other scripts see.

<small>Created 2026-07-15</small>
