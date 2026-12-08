---
title: Post
description: Posts the pending client record only when its Modified flag is true; it neither forces an untouched insert closed nor persists directly to a database.
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, post, modified]
---

```Delphi
procedure Post;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Posts the pending client record only when its Modified flag is true.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.Edit;
  View['Status'].AsString := 'Ready';
  View.Post;
end;
```

### Usage

Posts the pending client record only when its Modified flag is true; it neither forces an untouched insert closed nor persists directly to a database.

- Assign/clear the intended fields before posting an inserted record.
- Validate business-required values explicitly.
- Use the DataView/module save workflow for database persistence and check its `Log.Status`; do not equate this method with SQL success.

### Additional Technical Info

`Post` completes a modified edit/insert in the concrete view's in-memory client dataset.

Both shipped descendants execute `if FQuery.Modified then FQuery.Post`. Consequently an edit or append that made no field modification is left in its current state; notably, [`Insert`](Insert.md) on a SQL view followed immediately by `Post` can remain `dsInsert` because entering insert does not itself set `Modified`.

When called, client-dataset `Post` commits the current record buffer and runs dataset events/provider verification.

### Additional AI Info

Use `View.Post` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Assign/clear the intended fields before posting an inserted record.

<small>Created 2026-07-15</small>
