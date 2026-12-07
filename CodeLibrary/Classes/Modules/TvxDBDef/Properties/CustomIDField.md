---
title: CustomIDField
description: Gets or sets the raw database field identifier updated when Velox flags source records as processed.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - database-definition
  - field
  - sql
---

```Delphi
property CustomIDField: String read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Gets or sets the raw database field identifier updated when Velox flags source records as processed.
  if Source <> nil then
    Value := Source.CustomIDField
  else
    Value := '';
end;
```

### Usage

`CustomIDField` gets or sets the raw database field identifier updated when Velox flags source records as processed.

**Security, errors and quirks**

- Velox does not quote the identifier. Reserved words, whitespace, qualified names and database-specific casing/quoting rules can make the generated statement fail.
- Untrusted or syntactically active text can change the generated SQL. Never copy transaction/user input into this property.
- An empty or missing field is not rejected by the setter; failure occurs later when configuration is checked or SQL executes.
- Different flagged dataviews share this one definition-level field setting. It must be valid for each effective target table.
- Assignment does not save the module. It can affect only the current loaded instance unless an authorised host workflow persists the configuration.

### Additional Technical Info

`CustomIDField` contains the database column name that Velox places on the left side of the processed-record update assignment.

New definitions default to an empty string. Older FloID-style configuration can migrate to `XFLO_ID`.

When flagging runs, the SQL dataview terminal concatenates this value directly into SQL shaped like:

```SQL
UPDATE <table> SET <CustomIDField>=<processed CustomIDValue> WHERE ...
```

Assignment therefore changes live definition configuration that may be consumed after successful flow processing; it does not update any database row immediately.

**Related entries**

- [`CustomIDValue`](CustomIDValue.md) and [`CustomIDValueProcessed`](../Methods/CustomIDValueProcessed.md) — right-hand expression and tag-expanded result.
- [`UpdateIDFields`](UpdateIDFields.md) and [`DoUpdateIDFields`](DoUpdateIDFields.md) — update gates.
- [`TvxDBDef`](../../TvxDBDef.md) — generated SQL and lifecycle.

### Additional AI Info

Use `Source.CustomIDField` with the `TvxDBDef` receiver illustrated here. The example accesses it through [Source](../../../../Variables/Modules/Source.md).

<small>Created 2026-07-15</small>
