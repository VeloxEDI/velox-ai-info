---
title: "DATA_Holiday"
description: "Provides the friendly dataset conventionally used for country- and region-scoped holiday working data."
sidebar_position: 34
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - holiday
---

```Delphi
DATA_Holiday: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Holiday, ['Name,string,100', 'HolidayDate,datetime', 'CountryNum,integer']);
  if not DATA_Holiday.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Holiday.Append;
  DATA_Holiday['Name'].AsString := 'Example Holiday';
  DATA_Holiday['HolidayDate'].AsDateTime := EncodeDate(2026, 12, 31);
  DATA_Holiday['CountryNum'].AsInteger := 1;
  DATA_Holiday.Post;
  Value := DATA_Holiday.RecordCount;
end;
```

### Usage

`DATA_Holiday` provides the friendly dataset conventionally used for country- and region-scoped holiday working data.

**Conventional VxData context**

The current `Holiday` table has `CountryNum`, optional `RegionNum`, `HolidayDate`, name, validity and audit fields. Foreign keys relate the scope to country and region records. No calendar is loaded automatically, and the dataset does not decide which national, regional or organisational holiday rules apply.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Holiday calculations are only as complete as the explicit query and data set. Preserve country/region scope, time-zone/date semantics and validity rules in the calling process.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Holiday` is the friendly dataset conventionally used for holiday-date reference rows. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Name`, `HolidayDate`, `CountryNum`. Before generating the same field access on `DATA_Holiday`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
