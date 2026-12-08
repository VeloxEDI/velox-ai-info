---
title: "ExecSQLSource"
description: "Executes SQL on the primary source database connection."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, sql, source, database]
---

```Delphi
function ExecSQLSource(const aSQL: string): boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Executes SQL on the primary source database connection.
  Value := ExecSQLSource(
    'update ExampleInbound set ReadFlag = 1 where MessageID = 1001');
end;
```

### Usage

`ExecSQLSource` executes SQL on the primary source database connection.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aSQL` | `string`, `const` | Complete non-query SQL text for the primary source connection. Parameter checking is disabled. |

**Returns**

`True` after direct query execution returns normally; `False` after a caught exception. Affected-row count is not returned and no commit is performed here.

**Security and safety**

The method performs no value parameterisation. Treat the source as an external system of record: require explicit authorisation, avoid untrusted concatenation, and do not expose secrets in logged text. Execution is synchronous and may block.

**Usage notes**

Do not assume destination transaction semantics apply merely because the names are parallel. If atomic source changes are required, confirm the configured driver's transaction policy and the surrounding map's connection lifecycle.

### Additional Technical Info

`ExecSQLSource` executes non-query SQL on source connection index `0`. It is an exact wrapper around [`ExecSQLStatementSource`](ExecSQLStatementSource.md).

The objects and values are fictional.

That method selects `SourceDBCons[0].SQLDATA`, creates a query, sets `ParamCheck := False`, logs the SQL and calls `ExecSQL(True)`, then frees a successfully created query.

**Side effects and errors**

The statement can modify the source system and the full text is logged. SQL errors after query creation are caught, logged and suppressed into `False`; no cleanup transaction call is made.

**Related entries**

- [`ExecSQLStatementSource`](ExecSQLStatementSource.md) accepts a zero-based source index.
- [`ExecSQLDest`](ExecSQLDest.md) explicitly starts/reuses a destination Velox transaction.

### Additional AI Info

When choosing a companion entry for `ExecSQLSource`, consider [ExecSQLStatementSource](ExecSQLStatementSource.md) — executes SQL on a selected source database connection.

**Result** `True` after direct query execution returns normally; `False` after a caught exception. Affected-row count is not returned and no commit is performed here.

<small>Created 2026-07-15</small>
