---
title: RollbackTran
description: Rolls back and ends the current SQL transaction when transactions are enabled and one is active.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, database, transaction, rollback]
---

```Delphi
procedure RollbackTran;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
var
  Con: TvxDBCon;
begin
  // Only invoke this operation for a transaction boundary the caller is authorised to finish. LogError reports failure; it does not perform the transaction operation or undo prior external effects.
  // RollbackTran rolls back and ends the current SQL transaction when transactions are enabled and one is active.
  Con := DBCon;
  if Con = nil then
  begin
    LogError('No database connection is available.');
    Exit;
  end;
  try
    Con.RollbackTran;
  except
    LogError('Database rollback failed: ' + ExceptionToString(ExceptionType, ExceptionParam));
    Exit;
  end;
end;
```

### Usage

`RollbackTran` rolls back and ends the current SQL transaction when transactions are enabled and one is active.

**Behaviour**

No return value identifies whether rollback occurred. It affects database changes enlisted on the same transaction/connection; it cannot undo already committed work or filesystem, email, HTTP and other external effects.

**Errors and quirks**

- No active transaction produces a silent no-op.
- A pre-existing transaction can be rolled back even when this script's StartTransaction call was a no-op.
- Transaction-disabled configuration makes this method a no-op, but [`DisconnectDatabase`](DisconnectDatabase.md) still calls the SQL connection's rollback path before disconnecting.
- If Velox cannot obtain the connection, the call can fail with an object-reference error. Database and driver rollback errors are raised to the script.

### Additional Technical Info

`RollbackTran` cancels changes in and ends the transaction currently held by this DB connection wrapper.

With transactions enabled, it obtains SQLDATA and calls `VxRollbackTran`, which invokes Velox DBX `RollbackFreeAndNil` only when `InTransaction` is true. It logs a SQL rollback comment only when an actual transaction was rolled back.

**Related entries**

- [`StartTransaction`](StartTransaction.md) and [`CommitTran`](CommitTran.md) — begin/commit paths.
- [`DisconnectDatabase`](DisconnectDatabase.md) — implicit rollback plus disconnect.

### Additional AI Info

Identify the exact DB Connection on which the work started before using RollbackTran. For a persistence check, read the business key independently after transaction completion. The state of an in-memory dataset alone cannot establish that outcome.

<small>Created 2026-07-15</small>
