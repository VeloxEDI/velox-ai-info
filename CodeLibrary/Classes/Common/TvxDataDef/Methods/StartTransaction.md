---
title: StartTransaction
description: Sequentially starts transactions on a data definition's configured database connections without providing distributed atomicity or nested ownership.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, hidden-ancestor, data-definition, transaction, begin]
---

```Delphi
function StartTransaction: Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxDBDef;
begin
  // This helper returns False after logging failure. The calling event must check the result and Exit before doing further work; an Exit inside the helper does not exit its caller. Follow mandatory script failure handling. Establish ownership of the transaction boundary before calling this example. Rollback is attempted explicitly on failure; it cannot undo earlier committed connections, and its result is checked separately.
  // Sequentially starts transactions on a data definition's configured database connections without providing distributed atomicity or nested ownership.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  Value := False;
  if Data = nil then
  begin
    LogError('No data definition is available.');
    Exit;
  end;
  if not Data.StartTransaction then
  begin
    LogError('Not all database transactions could be started.');
    if not Data.RollbackTran then
      LogError('Best-effort transaction rollback was incomplete.');
    Exit;
  end;
  Value := True;
end;
```

### Usage

`StartTransaction` sequentially starts transactions on a data definition's configured database connections without providing distributed atomicity or nested ownership.

- On a false result, call `RollbackTran` and treat rollback failure as a separate error.
- Put the shortest possible database-only work between start and commit/rollback; do not hold locks across file, email, HTTP or user-interaction work.
- Do not infer transaction ownership from a true result: a connection may have had transactions disabled or may already have been in a transaction.

### Additional Technical Info

`StartTransaction` visits the data definition's database links in order and asks each linked connection to start a DBX transaction.

The data definition sets its internal `FTransactionStarted` flag before touching any connection. It then calls `DBCons[index].DBCon.vxStartTransaction` from index zero while the result remains true.

Otherwise the underlying `TvxSQLConnection` calls `BeginTransaction` only when `InTransaction=False`; an already-active transaction is also a no-op.

If a call raises, Velox logs `Error creating SQL transaction`, returns false and stops. An empty connection list returns true after setting the flag.

### Additional AI Info

Use `Data.StartTransaction` with the `TvxDataDef` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). The Code Library also has `StartTransaction` on `TvxDBCon`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
