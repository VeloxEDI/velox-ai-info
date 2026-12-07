---
title: "DATA_Setting"
description: "Provides the friendly client dataset conventionally used for explicitly queried Setting rows."
sidebar_position: 72
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - setting
---

```Delphi
DATA_Setting: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Setting, ['Code,string,100', 'Description,string,255', 'Value,string,255', 'ValueType,string,20']);
  if not DATA_Setting.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Setting.Append;
  DATA_Setting['Code'].AsString := 'EXAMPLE_SETTING';
  DATA_Setting['Description'].AsString := 'Fictional setting';
  DATA_Setting['Value'].AsString := 'Example';
  DATA_Setting['ValueType'].AsString := 'String';
  DATA_Setting.Post;
  Value := DATA_Setting.RecordCount;
end;
```

### Usage

`DATA_Setting` provides the friendly client dataset conventionally used for explicitly queried Setting rows.

**Conventional VxData context**

The current `Setting` table has identity `Num`, required code, description, textual value, value type and system-setting flag. This object is distinct from the shared `Settings` configuration variable/cache and does not perform typed conversion, caching or lookup automatically.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Setting values can influence sensitive behaviour and may contain confidential configuration. Select and log only what is required, validate `ValueType`, and never confuse a mutable row with the governed live configuration authority.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Setting` is a mutable client dataset conventionally used for rows from the VxData `Setting` table or another explicit setting projection. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.
- [`Settings`](../Config/Settings.md) is the separate shared configuration accessor.

### Additional AI Info

The worked record uses `Code`, `Description`, `Value`. Before generating the same field access on `DATA_Setting`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
