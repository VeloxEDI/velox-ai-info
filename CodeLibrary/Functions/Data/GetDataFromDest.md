---
title: "GetDataFromDest"
description: "Opens SQL into a client dataset using the primary destination database connection."
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, destination, sql, dataset]
---

```Delphi
procedure GetDataFromDest(const aDataSet: TvxClientDataSet;
  const aSQL: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // GetDataFromDest opens SQL into a client dataset using the primary destination database connection.
  GetDataFromDest(DATA1,
    'select DocumentNo, Exported from ExampleTarget where Exported = 0');
  if Action.ActionStatus and DATA1.Active then
    Value := DATA1.RecordCount
  else
    Value := Null;
end;
```

### Usage

`GetDataFromDest` opens SQL into a client dataset using the primary destination database connection.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aDataSet` | `TvxClientDataSet` | Existing mutable dataset to rebind and open. |
| `aSQL` | `string`, `const` | Query SQL for destination index `0`; no parameter binding. |

**Returns**

No status. On success the same dataset is active; zero rows is a valid cursor.

**Errors**

The dataset has already been reset and may remain inactive or partly rebound. Inspect logs because the procedure has no result.

**Security and safety**

SQL is direct and fully logged; never concatenate untrusted values. Opening is synchronous, potentially large, and can observe transaction-dependent destination state. Do not concurrently mutate the context-owned dataset or connection.

### Additional Technical Info

`GetDataFromDest` opens SQL on the active map's primary destination connection into an existing client dataset. It is an exact wrapper for `GetDataSetFromDest(aDataSet, aSQL, 0)`.

The terminal method closes the dataset, disables `ParamCheck`, clears `FieldDefs`, assigns `FDest.DBCons[0].DBCon.SQLDATA`, sets/logs the command and opens it.

**Related entries**

- [`GetDataSetFromDest`](GetDataSetFromDest.md) selects a destination index.
- [`GetDataFromSource`](GetDataFromSource.md) targets source index `0`.

### Additional AI Info

Trace this read to the primary destination connection. Before reading a field, distinguish a query that failed to open from an active dataset with zero matching rows. Check the log for the former and the selection criteria for the latter.

<small>Created 2026-07-15</small>
