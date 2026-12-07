---
title: "DATA_Booking"
description: "Provides the friendly dataset conventionally used for transport booking header working data."
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - booking
---

```Delphi
DATA_Booking: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Booking, ['BookingNo,string,50', 'VoyageNo,string,50', 'Code,string,100']);
  if not DATA_Booking.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Booking.Append;
  DATA_Booking['BookingNo'].AsString := 'BOOKING-001';
  DATA_Booking['VoyageNo'].AsString := 'VOYAGE-001';
  DATA_Booking.Post;
  Value := DATA_Booking.RecordCount;
end;
```

### Usage

`DATA_Booking` provides the friendly dataset conventionally used for transport booking header working data.

**Conventional VxData context**

The current VxData `Booking` table contains transaction/application/party/source references, booking/voyage/vessel/port identifiers, commodity/UOM/quantity/weight/cubic/temperature data, status/revision/hashes and audit fields. Booking events and issues are separate tables; this variable neither loads them nor enforces their relationships.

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

`DATA_Booking` is the friendly dataset conventionally used for transport booking data. It is a live `TvxClientDataSet` reference; the friendly name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema/records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- `DATA_Voyage`, `DATA_Vessel`, `DATA_Port` and `DATA_Temperature` are separate friendly datasets documented later.

### Additional AI Info

The worked record uses `BookingNo`, `VoyageNo`. Before generating the same field access on `DATA_Booking`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
