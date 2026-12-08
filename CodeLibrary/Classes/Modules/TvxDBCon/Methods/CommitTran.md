---
title: CommitTran
description: Commits and ends the current SQL transaction when transactions are enabled and one is active.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, database, transaction, commit]
---

```Delphi
procedure CommitTran;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
var
  Con: TvxDBCon;
begin
  // Only invoke this operation for a transaction boundary the caller is authorised to finish. LogError reports failure; it does not perform the transaction operation or undo prior external effects.
  // CommitTran commits and ends the current SQL transaction when transactions are enabled and one is active.
  Con := DBCon;
  if Con = nil then
  begin
    LogError('No database connection is available.');
    Exit;
  end;
  try
    Con.CommitTran;
  except
    LogError('Database commit failed: ' + ExceptionToString(ExceptionType, ExceptionParam));
    Exit;
  end;
end;
```

### Usage

`CommitTran` commits and ends the current SQL transaction when transactions are enabled and one is active.

**Behaviour**

There is no return value distinguishing a commit from a no-op. A successful commit makes all changes enlisted on that SQL connection durable according to database/driver rules and ends the stored transaction.

**Errors and quirks**

- With no active transaction, the function quietly does nothing.
- If StartTransaction previously saw an already-active transaction, this call can commit that pre-existing transaction; no per-script ownership token exists.
- If Velox cannot obtain the connection, the call can fail with an object-reference error. Database and driver commit errors are raised to the script.
- Commit affects the SQL connection, not arbitrary database work performed through other connections and not external file/network effects.
- A commit cannot be undone by a later script exception or RollbackTran.

**Side effects**

Can permanently publish database changes and release transaction resources/locks. It does not save the `TvxDBCon` module configuration.

### Additional Technical Info

`CommitTran` commits and ends the transaction currently held by this DB connection wrapper.

When transactions are disabled it does nothing. A SQL log comment is written only when a transaction was actually committed.

**Related entries**

- [`StartTransaction`](StartTransaction.md) and [`RollbackTran`](RollbackTran.md) — begin/cancel paths.
- [`TvxDBCon`](../../TvxDBCon.md) — shared connection context.

### Additional AI Info

Identify the exact DB Connection on which the work started before using CommitTran. For a persistence check, read the business key independently after transaction completion. The state of an in-memory dataset alone cannot establish that outcome.

<small>Created 2026-07-15</small>
