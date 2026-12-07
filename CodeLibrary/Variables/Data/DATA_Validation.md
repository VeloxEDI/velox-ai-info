---
title: "DATA_Validation"
description: "Provides a friendly general-purpose dataset convention for validation findings and working results."
sidebar_position: 89
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - dataset
  - validation
---

```Delphi
DATA_Validation: TvxClientDataSet
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Create the working fields before adding the sample record.
  CreateData(DATA_Validation, ['RuleCode,string,100', 'Passed,boolean', 'Message,string,500']);
  if not DATA_Validation.Active then
  begin
    Value := Null;
    Exit;
  end;
  DATA_Validation.Append;
  DATA_Validation['RuleCode'].AsString := 'REQUIRED-CODE';
  DATA_Validation['Passed'].AsBoolean := False;
  DATA_Validation['Message'].AsString := 'Code is required';
  DATA_Validation.Post;
  Value := DATA_Validation.RecordCount;
end;
```

### Usage

`DATA_Validation` provides a friendly general-purpose dataset convention for validation findings and working results.

**Conventional VxData context**

No single current VxData base table or built-in validation schema is attached to this name. Scripts define the fields, severity model, record scope and population rules they require.

This convention guides queries and field names; it is not a runtime schema contract. Custom SQL, configuration and customer extensions may return a different subset, aliases or additional columns. Use `FindField` for optional fields and validate types at the integration boundary.

**Behaviour, lifecycle and side effects**

- Velox loads all returned rows into memory and preserves fetched string whitespace. Large results can use substantial memory.
- Navigation, filtering, indexing and edits mutate the shared object. Closing or recreating it invalidates retained fields, bookmarks and record positions.
- `Post` updates the client dataset; it does not prove an external database write or transaction commit. Persistence belongs to the function or SQL used for that purpose.
- Data helpers commonly catch and log SQL or creation failures, potentially leaving the object inactive or reset. Invalid field, conversion and dataset-state operations can still raise.
- Action cleanup closes friendly datasets. Velox owns the object; scripts must not free it or rely on its records surviving another action execution.

### Additional Technical Info

`DATA_Validation` is an action-owned friendly dataset intended for the role described below. It is a live `TvxClientDataSet` reference; its name does not load data, select a connection, execute SQL or impose a field layout.

`CreateData`, Data query helpers and load methods can each replace its schema and records.

Define pass/fail/severity semantics, clear stale rows before reuse and keep sensitive input values out of diagnostic messages.

**Related entries**

- [`Datasets`](../../ScriptingGuide/Datasets.md) explains cursor, field, edit and ownership rules.
- [`CreateData`](../../Functions/Data/CreateData.md) creates an explicit in-memory schema.
- [`GetData`](../../Functions/Data/GetData.md) and [`GetDataFromDB`](../../Functions/Data/GetDataFromDB.md) explicitly populate a dataset.
- [`TvxClientDataSet`](../../Classes/Data/TvxClientDataSet.md) is the exposed class.

### Additional AI Info

The worked record uses `RuleCode`, `Passed`, `Message`. Before generating the same field access on `DATA_Validation`, find the query or Definition that populated it and confirm those columns exist. Check whether it returned a row.

<small>Created 2026-07-15</small>
