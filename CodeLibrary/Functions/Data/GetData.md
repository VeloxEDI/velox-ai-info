---
title: "GetData"
description: "Opens SQL into a client dataset using the Velox Data database connection."
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data-platform, sql, dataset]
---

```Delphi
procedure GetData(const aDataSet: TvxClientDataSet;
  const aSQL: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // GetData opens SQL into a client dataset using the Velox Data database connection.
  GetData(DATA1,
    'select ItemID, Status from ExampleQueue where Status = ''Ready''');
  if Action.ActionStatus and DATA1.Active then
    Value := DATA1.RecordCount
  else
    Value := Null;
end;
```

### Usage

`GetData` opens SQL into a client dataset using the Velox Data database connection.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aDataSet` | `TvxClientDataSet`, `const` reference | Mutable dataset to close, clear, bind to SQLD and open. |
| `aSQL` | `string`, `const` | Query text expected to return a cursor. Parameter recognition is disabled. |

**Returns**

No status. A successful call leaves `aDataSet.Active = True`; an empty cursor is not a failure.

**Security and data safety**

The SQL text is direct and fully logged. Do not concatenate untrusted input, and select only columns/rows required by the map. The function does not establish read-only behaviour; database permissions and statement text determine what the connection can do, although opening `Active` is intended for cursor-returning SQL.

### Additional Technical Info

`GetData` closes and rebinds a supplied client dataset, then opens a query on the Velox Data database connection (`gSystemConnection.SQLD`).

The objects are fictional.

The method closes the dataset, disables `SQLDataSet.ParamCheck`, clears `FieldDefs`, assigns `gSystemConnection.SQLD`, sets and logs `CommandText`, and opens it with `Active := True`.

**Side effects and errors**

Existing fields, cursor position, edits, SQL and connection are discarded. Exceptions are caught, reduced to a key SQL error line for the message, logged with the script/full SQL context and suppressed. There is no Boolean result; after failure the dataset can be inactive and partially rebound.

Large results can delay the map and consume client-dataset memory; later cursor operations may perform further fetches. The same dataset must not be rebound while another consumer uses it.

**Related entries**

- [`GetConfig`](GetConfig.md) targets Velox configuration data.
- [`ExecSQLData`](ExecSQLData.md) explicitly starts/reuses an SQLD transaction before opening.
- [`ExecSQL`](ExecSQL.md) executes non-query SQLD statements.

### Additional AI Info

Trace this read to the Velox Data database. Before reading a field, distinguish a query that failed to open from an active dataset with zero matching rows. Check the log for the former and the selection criteria for the latter.

<small>Created 2026-07-15</small>
