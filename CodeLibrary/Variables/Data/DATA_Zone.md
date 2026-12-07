---
title: "DATA_Zone"
description: "Provides the friendly dataset conventionally used for VxData geographic zone reference data."
sidebar_position: 92
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - zone
---

```Delphi
DATA_Zone: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Zone, ['Code,string,50', 'Zone,string,100', 'CountryNum,integer', 'RegionNum,integer']);
  if not DATA_Zone.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Zone.Append;
  DATA_Zone['Code'].AsString := 'ZONE-001';
  DATA_Zone['Zone'].AsString := 'Example service zone';
  DATA_Zone['CountryNum'].AsInteger := 1;
  DATA_Zone['RegionNum'].AsInteger := 10;
  DATA_Zone.Post;
  Value := DATA_Zone.RecordCount;
end;
```

### Usage

`DATA_Zone` provides the friendly dataset conventionally used for VxData geographic zone reference data.

**Conventional VxData context**

The current `Zone` table carries application, country and region scope together with code, zone text, hash and audit fields.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_Zone` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Region`](DATA_Region.md) and [`DATA_Country`](DATA_Country.md) are independent reference workspaces.

### Additional AI Info

The worked record uses `Code`, `Zone`, `CountryNum`. Before generating the same field access on `DATA_Zone`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
