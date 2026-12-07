---
title: "ExecSQLStatementSource"
description: "Executes SQL on a selected source database connection."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, sql, source, database]
---

```Delphi
function ExecSQLStatementSource(const aSQL: string;
  aDBIndex: integer): boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Executes SQL on a selected source database connection.
  Value := ExecSQLStatementSource(
    'update ExampleInbound set ReadFlag = 1 where MessageID = 1001', 1);
end;
```

### Usage

`ExecSQLStatementSource` executes SQL on a selected source database connection.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aSQL` | `string`, `const` | Complete source SQL. Parameter recognition is disabled. |
| `aDBIndex` | `integer` | Zero-based source-list position. The script declaration requires it. |

**Returns**

`True` when direct execution returns normally; `False` for an SQL exception caught after query creation. Indexed connection lookup and query creation happen before the protected query body and can propagate. Rows affected are discarded and transaction completion is not reported.

**Security and safety**

Parameter binding is unavailable through this helper. Do not concatenate untrusted input, expose credentials in SQL, or modify a source system without explicit authorisation. Execution is synchronous and may wait on the remote database.

### Additional Technical Info

`ExecSQLStatementSource` executes non-query SQL on a source connection selected by zero-based index. Unlike the destination form, its current implementation does not explicitly start a Velox transaction.

The function selects `SourceDBCons[aDBIndex].SQLDATA`, creates a query, sets `ParamCheck := False`, appends and logs `aSQL`, calls `ExecSQL(True)`, and frees the query.

**Side effects and errors**

The statement may change the external source system and is logged in full.

**Related entries**

- [`ExecSQLSource`](ExecSQLSource.md) fixes the source index at `0`.
- [`ExecSQLStatementDest`](ExecSQLStatementDest.md) explicitly starts/reuses a destination transaction.

### Additional AI Info

When choosing a companion entry for `ExecSQLStatementSource`, consider [ExecSQLSource](ExecSQLSource.md) — executes SQL on the primary source database connection.

<small>Created 2026-07-15</small>
