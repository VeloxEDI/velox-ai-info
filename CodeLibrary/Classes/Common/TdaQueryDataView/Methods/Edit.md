---
title: Edit
description: "Call Edit when the current record in a query DataView needs to be changed."
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, edit, dataset-state]
---

```Delphi
procedure Edit;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Places the concrete view's current client record into edit state.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.Edit;
  View['Status'].AsString := 'Ready';
  View.Post;
end;
```

### Usage

Call `Edit` when the current record in a query DataView needs to be changed. Assign the required fields, then complete the operation with `Post` or abandon it with `CancelPost` in the owning exception path.

- Check [`Empty`](../Properties/Empty.md) carefully; it reports EOF and is not a safe existence test at every cursor position.
- Do not assume the edit acquires a database lock or begins a transaction.

### Additional Technical Info

`Edit` begins modification of the current record in the client dataset owned by a concrete DataView.

The terminal `TDataSet.Edit` checks browse state, datasource editing permission and modifiability; an empty modifiable dataset can enter insert state instead.

No field changes occur until assignments are made. [`Post`](Post.md) only calls the client post when `FQuery.Modified` is true, and client posting is still not the same as the SQL DataView save/apply operation.

### Additional AI Info

Use `View.Edit` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Check [`Empty`](../Properties/Empty.md) carefully; it reports EOF and is not a safe existence test at every cursor position.

<small>Created 2026-07-15</small>
