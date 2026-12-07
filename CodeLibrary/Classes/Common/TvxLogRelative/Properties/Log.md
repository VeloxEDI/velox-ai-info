---
title: Log
description: Lazily resolves the live Velox log inherited from a parent or owner, a system-log override, or a newly owned private log.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, log, lazy, ownership, lifecycle]
---

```Delphi
property Log: TvxLog read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxDBDef;
begin
  // Resolves on first access the live Velox log from a parent or owner, a system-log override, or a newly owned private log.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  if Data.Log <> nil then
    Data.Log.LogSQLComment('Preparing data-definition work');
end;
```

### Usage

resolves on first access the live Velox log from a parent or owner, a system-log override, or a newly owned private log.

- Treat the result as a borrowed live object unless you created the owning object and understand its private-log path; never free it from a script.
- Do not retain it across owner/parent changes, resets or teardown.
- Logging mutates execution status/history and can cause database, notification or UI effects through the `TvxLog` operation.

### Additional Technical Info

`Log` returns the live `TvxLog` associated with a Velox object. Reading it is lazy and may resolve or construct state; it is not a passive stored-field read.

When no cached log exists, `TvxLogRelative.GetLog` uses this order:

3. the global system log when the concrete class overrides `UseSystemLog=True`; or
4. a new `TvxLog` owned by this object, with its `Test` value copied from the current object.

A `TvxLog` object returns itself. Changing parent or owner clears the cache. If a borrowed log is destroyed, notification clears the reference and a later read resolves again.

#### Related entries

- [`Test`](Test.md) supplies the test context copied into a newly created private log.
- [`TvxLog`](../../../Modules/TvxLog.md) documents the returned class.
- [`LogSQLComment`](../../../Modules/TvxLog/Methods/LogSQLComment.md) writes a comment to the SQL log.

### Additional AI Info

Use `Data.Log` with the `TvxLogRelative` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
