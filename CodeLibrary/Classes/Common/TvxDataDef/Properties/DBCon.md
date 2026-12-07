---
title: DBCon
description: Returns the concrete database connection behind the first database link, lazily loading it and failing when no first link exists.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, hidden-ancestor, data-definition, database-connection, first]
---

```Delphi
property DBCon: TvxDBCon read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Con: TvxDBCon;
  Data: TvxDBDef;
begin
  // This helper returns False after logging failure. The calling event must check the result and Exit before doing further work; an Exit inside the helper does not exit its caller. Follow mandatory script failure handling.
  // DBCon returns the database connection behind the first database link, loading on first access it and failing when no first link exists.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  Value := False;
  if Data = nil then
  begin
    LogError('No data definition is available.');
    Exit;
  end;
  if Data.DBConCount = 0 then
  begin
    LogError('No database connection is configured.');
    Exit;
  end;
  Con := Data.DBCon;
  if Con = nil then
  begin
    LogError('The primary database connection did not load.');
    Exit;
  end;
  Value := True;
end;
```

### Usage

`DBCon` returns the database connection behind the first database link, loading on first access it and failing when no first link exists.

- Check `DBConCount > 0` before access, then check the returned object for nil.
- Use [`DBCons`](DBCons.md) when a data definition contains multiple connections and the intended one is not explicitly known to be first.
- Do not retain the reference beyond the owning data definition's lifetime.

### Additional Technical Info

`DBCon` is a convenience alias for the concrete `TvxDBCon` owned by `DBCons[0]`. It does not search for an active or writable connection.

There is no `DBConCount` guard, so reading this property when the link list is empty raises a list-index exception.

The first object is a `TvxDBLink`, not necessarily an already loaded connection. Its `DBCon` getter lazily creates a `TvxDBCon`, calls `LoadModule` with the link GUID and frees it again if `ModuleLoaded` remains false. Load exceptions are caught and logged by the link; the property can consequently return nil. Reading can therefore allocate objects, query configuration data and add log entries.

The choice of index zero is configuration order.

#### Related entries

- [`DBConCount`](DBConCount.md) and [`DBCons`](DBCons.md) expose the underlying link list.
- [`TvxDBCon`](../../../Modules/TvxDBCon.md) and [`TvxDBLink`](../../../Modules/TvxDBLink.md) describe the returned connection and its lazy link.

### Additional AI Info

Use `Data.DBCon` with the `TvxDataDef` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
