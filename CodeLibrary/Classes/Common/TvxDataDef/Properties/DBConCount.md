---
title: DBConCount
description: Returns the number of database-link objects currently attached to a data definition.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, data-definition, database-connection, count]
---

```Delphi
property DBConCount: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxDBDef;
begin
  // DBConCount returns the number of database-link objects currently attached to a data definition.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  Value := Data.DBConCount > 0;
end;
```

### Usage

`DBConCount` returns the number of database-link objects currently attached to a data definition.

### Additional Technical Info

`DBConCount` is the current item count of the data definition's owned `TvxDBLink` list.

The getter returns `FDBCons.Count` when the list exists and zero otherwise. Normal `TvxDataDef` construction creates the list, so the nil branch mainly protects lifecycle edges.

Accessing a link's [`DBCon`](DBCon.md) may still perform a lazy load and return nil. Valid indexes for [`DBCons`](DBCons.md) are zero through `DBConCount - 1` at the moment of access.

The list belongs to the data definition and can be rebuilt when modules are loaded or transferred.

#### Related entries

- [`DBCon`](DBCon.md) accesses the first concrete connection.
- [`DBCons`](DBCons.md) accesses an individual link.
- [`TvxDBLink`](../../../Modules/TvxDBLink.md) describes each counted object.

### Additional AI Info

Use `Data.DBConCount` with the `TvxDataDef` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
