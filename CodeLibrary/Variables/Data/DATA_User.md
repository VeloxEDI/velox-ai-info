---
title: "DATA_User"
description: "Provides the friendly dataset conventionally used for VxData user-reference working data."
sidebar_position: 88
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - user
---

```Delphi
DATA_User: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_User, ['Num,integer', 'Code,string,100', 'FirstName,string,100', 'LastName,string,100']);
  if not DATA_User.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_User.Append;
  DATA_User['Num'].AsInteger := 1;
  DATA_User['Code'].AsString := 'EXAMPLE';
  DATA_User['FirstName'].AsString := 'Example';
  DATA_User['LastName'].AsString := 'User';
  DATA_User.Post;
  Value := DATA_User.RecordCount;
end;
```

### Usage

`DATA_User` provides the friendly dataset conventionally used for VxData user-reference working data.

**Conventional VxData context**

The current `[User]` table carries application and party defaults, code, first and last names, email, phone, synchronisation, hash and audit data. Email is not unique and is not guaranteed to be the username.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_User` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

Treat names, email and phone as personal data; select, log and retain only what the flow requires.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `Num`, `Code`, `FirstName`. Before generating the same field access on `DATA_User`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
