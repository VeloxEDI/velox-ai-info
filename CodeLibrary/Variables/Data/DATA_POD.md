---
title: "DATA_POD"
description: "Provides the friendly dataset conventionally used for shipment proof-of-delivery working data."
sidebar_position: 54
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - proof-of-delivery
---

```Delphi
DATA_POD: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_POD, ['ShipmentHdrNum,integer', 'Code,string,100', 'SignedBy,string,100', 'Description,string,200']);
  if not DATA_POD.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_POD.Append;
  DATA_POD['ShipmentHdrNum'].AsInteger := 1001;
  DATA_POD['Code'].AsString := 'POD-001';
  DATA_POD['SignedBy'].AsString := 'Example Recipient';
  DATA_POD['Description'].AsString := 'Fictional proof of delivery';
  DATA_POD.Post;
  Value := DATA_POD.RecordCount;
end;
```

### Usage

`DATA_POD` provides the friendly dataset conventionally used for shipment proof-of-delivery working data.

**Conventional VxData context**

The current `Shipment_POD` table requires `ShipmentHdrNum`, can reference POD type/status, and contains code/date, signer, MIME type, binary signature/image/PDF data, filename, location/coordinates/vehicle/person/description, revision/status, hashes and audit fields. Events and issues are separate tables.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Binary signature, image and PDF columns can be large and sensitive. Select them only when needed, account for in-memory materialisation and never assume a filename, MIME type, coordinates or signer prove authenticity by themselves.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_POD` is the friendly dataset conventionally used for shipment proof-of-delivery rows. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `ShipmentHdrNum`, `Code`, `SignedBy`. Before generating the same field access on `DATA_POD`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
