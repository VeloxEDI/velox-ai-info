---
title: "DATA_ShipmentManifest"
description: "Provides the friendly dataset conventionally used for shipment-manifest working data."
sidebar_position: 75
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - shipment-manifest
---

```Delphi
DATA_ShipmentManifest: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_ShipmentManifest, ['Code,string,100', 'BillToNum,integer', 'PickUpEarliestDate,datetime']);
  if not DATA_ShipmentManifest.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_ShipmentManifest.Append;
  DATA_ShipmentManifest['Code'].AsString := 'MANIFEST-001';
  DATA_ShipmentManifest['BillToNum'].AsInteger := 1001;
  DATA_ShipmentManifest['PickUpEarliestDate'].AsDateTime := EncodeDate(2026, 8, 1);
  DATA_ShipmentManifest.Post;
  Value := DATA_ShipmentManifest.RecordCount;
end;
```

### Usage

`DATA_ShipmentManifest` provides the friendly dataset conventionally used for shipment-manifest working data.

**Conventional VxData context**

The current `Shipment_Manifest` table contains interchange/partner/application/type/status, billing/consignor/user/source and ship-from address references; code/date/pick-up window; copied ship-from/contact details; revision/status, hashes and audit fields. Shipments are separate rows that require the manifest key.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Current helper queries scope manifest lookup by application, BillTo and code. This object does not apply that scope unless the explicit helper/query is used, and it does not automatically enumerate shipments.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_ShipmentManifest` is the friendly dataset conventionally used for shipment manifest headers. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`DATA_Shipment`](DATA_Shipment.md) is an independent child dataset.

### Additional AI Info

The worked record uses `Code`, `BillToNum`, `PickUpEarliestDate`. Before generating the same field access on `DATA_ShipmentManifest`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
