---
title: "DATA_Contact"
description: "Provides the friendly dataset conventionally used for Party contact working data."
sidebar_position: 25
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - contact
---

```Delphi
DATA_Contact: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Contact, ['Code,string,100', 'FirstName,string,100', 'LastName,string,100', 'Email,string,200']);
  if not DATA_Contact.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Contact.Append;
  DATA_Contact['Code'].AsString := 'CONTACT-001';
  DATA_Contact['FirstName'].AsString := 'Alex';
  DATA_Contact['LastName'].AsString := 'Example';
  DATA_Contact['Email'].AsString := 'alex@example.test';
  DATA_Contact.Post;
  Value := DATA_Contact.RecordCount;
end;
```

### Usage

`DATA_Contact` provides the friendly dataset conventionally used for Party contact working data.

**Conventional VxData context**

The current `Party_Contact` table has its own `Num`/`Id`, a required `PartyNum`, optional `Code`, salutation/name fields, email/text consent flags, email/phone values, hash and audit dates. It is not itself a Party master. Product helpers commonly query it by `PartyNum` and `Code`, but this variable does not perform that lookup automatically.

The active query or field definitions determine which columns are available. Use `FindField` before reading an optional column.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Read fields at the current record. Moving the cursor or changing a filter affects every script using this dataset. After closing or recreating it, look up fields again.
- `Post` updates the client dataset; it is not proof of an external database write or transaction commit. SQL or file effects belong to the function used to populate or persist it.
- Data helper functions generally catch and log SQL or creation failures, potentially leaving the object inactive or reset. Direct invalid field, conversion or dataset-state operations can raise.
- Action cleanup closes every friendly dataset. Velox owns the object; never free it or depend on records surviving another action execution.

**Alias and naming cautions**

Contact rows can contain personal information and communication preferences. Limit selected fields to the flow's purpose, avoid logging values unnecessarily and do not treat `SendEmail` or `SendTxt` as a complete consent or compliance decision outside the configured process.

The friendly suffix never validates record type, authenticates a party or application, enforces foreign keys or prevents the dataset being reused for unrelated data.

### Additional Technical Info

`DATA_Contact` is the friendly dataset conventionally used for contact records associated with a party. It is a live `TvxClientDataSet` reference; its name does not load data, choose a connection, execute SQL or impose a field layout.

`CreateData`, the Data query helpers and load methods can each replace its current schema and records.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Code`, `FirstName`, `LastName`. Before generating the same field access on `DATA_Contact`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
