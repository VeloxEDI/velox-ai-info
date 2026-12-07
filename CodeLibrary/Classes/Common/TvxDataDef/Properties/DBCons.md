---
title: DBCons
description: Returns a zero-based database-link object by its current configuration-list index without performing bounds checking.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-11-16T23:15:15Z"
keywords: [velox, scripting, hidden-ancestor, data-definition, database-link, indexed-property]
---

```Delphi
property DBCons[Index: Integer]: TvxDBLink read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  I: Integer;
  Link: TvxDBLink;
  Data: TvxDBDef;
begin
  // This helper returns False after logging failure. The calling event must check the result and Exit before doing further work; an Exit inside the helper does not exit its caller. Follow mandatory script failure handling.
  // DBCons returns a zero-based database-link object by its current configuration-list index without performing bounds checking.
  // Use this in a Map with a database source Definition.
  Data := Source;
  if Data = nil then Exit;
  Value := False;
  if Data = nil then
  begin
    LogError('No data definition is available.');
    Exit;
  end;
  for I := 0 to Data.DBConCount - 1 do
  begin
    Link := Data.DBCons[I];
    if Link = nil then
    begin
      LogError('Database link ' + IntToStr(I) + ' is unavailable.');
      Exit;
    end;
    if Link.DBCon = nil then
    begin
      LogError('Database connection ' + IntToStr(I) + ' did not load.');
      Exit;
    end;
  end;
  Value := True;
end;
```

### Usage

`DBCons` returns a zero-based database-link object by its current configuration-list index without performing bounds checking.

- Re-read `DBConCount` and stay within `0..count-1` in the same operation.
- Check `DBCons[I]` and its `DBCon` result before use; do not confuse the link with the connection.
- Do not assume index zero is semantically primary unless the module configuration defines it that way.

### Additional Technical Info

`DBCons[index]` returns one `TvxDBLink` from the data definition's current ordered list. The returned object describes a link to a connection; it is not itself the `TvxDBCon`.

Indexing is zero-based and there is no local range guard.

Reading the link is cheap, but subsequently reading its `DBCon` property may create a connection object, load its module from configuration and log a failure before returning nil. Link order is configuration order and is also the order used by the group transaction methods.

#### Related entries

- [`DBCon`](DBCon.md) is the unguarded `DBCons[0].DBCon` shortcut.
- [`StartTransaction`](../Methods/StartTransaction.md) visits these links in this order.
- [`TvxDBLink`](../../../Modules/TvxDBLink.md) documents the returned type.

### Additional AI Info

Use `Data.DBCons` with the `TvxDataDef` receiver illustrated here. The example obtains `Data` from [Source](../../../../Variables/Modules/Source.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
