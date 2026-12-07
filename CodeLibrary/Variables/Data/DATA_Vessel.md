---
title: "DATA_Vessel"
description: "Provides the friendly dataset conventionally used for VxData vessel-master working data."
sidebar_position: 90
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - vessel
---

```Delphi
DATA_Vessel: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Vessel, ['Code,string,50', 'Description,string,100', 'IMONo,string,20', 'CallSign,string,20']);
  if not DATA_Vessel.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Vessel.Append;
  DATA_Vessel['Code'].AsString := 'VESSEL-001';
  DATA_Vessel['Description'].AsString := 'Example vessel';
  DATA_Vessel['IMONo'].AsString := '0000000';
  DATA_Vessel['CallSign'].AsString := 'EXAMPLE';
  DATA_Vessel.Post;
  Value := DATA_Vessel.RecordCount;
end;
```

### Usage

`DATA_Vessel` provides the friendly dataset conventionally used for VxData vessel-master working data.

**Conventional VxData context**

The current `Vessel` table is application scoped and stores code/description, MMSI, IMO number, call sign, vessel type, nation, dimensions/capacity, validity, synchronisation and audit data.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_Vessel` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

Preserve leading characters in identifiers and validate the source before operational use.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Voyage`](DATA_Voyage.md) is the independent voyage workspace that can reference a vessel.

### Additional AI Info

The worked record uses `Code`, `Description`, `IMONo`. Before generating the same field access on `DATA_Vessel`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
