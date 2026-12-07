---
title: "DATA_Tracking"
description: "Provides the friendly dataset conventionally used for VxData shipment-tracking events."
sidebar_position: 85
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - tracking
---

```Delphi
DATA_Tracking: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Tracking, ['ShipmentHdrNum,integer', 'EventCode,string,50', 'EventDate,datetime', 'Location,string,250']);
  if not DATA_Tracking.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Tracking.Append;
  DATA_Tracking['ShipmentHdrNum'].AsInteger := 1001;
  DATA_Tracking['EventCode'].AsString := 'ARRIVED';
  DATA_Tracking['EventDate'].AsDateTime := Now;
  DATA_Tracking['Location'].AsString := 'Example depot';
  DATA_Tracking.Post;
  Value := DATA_Tracking.RecordCount;
end;
```

### Usage

`DATA_Tracking` provides the friendly dataset conventionally used for VxData shipment-tracking events.

**Conventional VxData context**

The current `Shipment_Tracking` table requires a shipment-header reference and can reference tracking type, status, user and source. It stores code, event time and ETA, event code, location, latitude/longitude, vehicle, person, description, status, hashes and audit fields. Deleting the parent shipment currently cascades to database tracking rows.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_Tracking` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

Preserve source and event-time semantics, define time-zone handling, validate coordinate representation and avoid exposing personal or vehicle details unnecessarily.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Shipment`](DATA_Shipment.md) is the independent shipment-header workspace.

### Additional AI Info

The worked record uses `ShipmentHdrNum`, `EventCode`, `EventDate`. Before generating the same field access on `DATA_Tracking`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
