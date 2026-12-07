---
title: Next
description: Advances one client record; SQL data views first capture configured primary-key values unless a save pass is active.
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, next, primary-key-capture]
---

```Delphi
procedure Next;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Next advances one client record; SQL data views first capture configured primary-key values unless a save pass is active.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  if not View.EOF then
    View.Next;
end;
```

### Usage

`Next` advances one client record; SQL data views first capture configured primary-key values unless a save pass is active.

- Use [`EOF`](../Properties/EOF.md) to control loops and be aware that SQL views collect key state during ordinary navigation.
- Explicitly post/cancel edits before moving when implicit resolution is undesirable.
- Do not insert extra `Next` calls merely to inspect EOF; they can affect primary-key accumulation.

### Additional Technical Info

`Next` moves the concrete view's client dataset forward by one visible record, with an extra SQL-view side effect.

The hidden base is an empty stub. `TdaSQLQueryDataView.Next` first calls `RecordPrimaryKeyValuesEvent(Self)` unless `FSaving=True`, then calls `FQuery.Next`.

The terminal dataset resolves pending edits before movement, sends scroll events and sets EOF after moving beyond the last record. Calling at EOF still performs browse-mode/event logic; SQL primary-key capture occurs before the attempted move.

### Additional AI Info

Use `View.Next` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

<small>Created 2026-07-15</small>
