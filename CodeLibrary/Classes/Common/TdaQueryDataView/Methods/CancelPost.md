---
title: CancelPost
description: Cancels the current pending edit or insert in the concrete data view's client dataset without undoing records already posted or persisted.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, cancel, edit-buffer]
---

```Delphi
procedure CancelPost;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Cancels the current pending edit or insert in the concrete data view's client dataset without undoing records already posted or persisted.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.CancelPost;
end;
```

### Usage

`CancelPost` cancels the current pending edit or insert in the data view's client dataset without undoing records already posted or persisted.

- Call this in the exception path that owns the current pending edit.
- Do not use it as a database transaction rollback; transaction control belongs to the surrounding Velox connection/action flow.
- After a successful cancel, re-read fields because the active record buffer may have been restored or repositioned.

### Additional Technical Info

`CancelPost` is declared by hidden `TdaQueryDataView` and used through a concrete view such as [`TdaSQLQueryDataView`](../../../Data/TdaSQLQueryDataView.md) or [`TdaCDSQueryDataView`](../../../Data/TdaCDSQueryDataView.md).

`TDataSet.Cancel` abandons only the current `dsEdit` or `dsInsert` buffer and returns the dataset to browse state; calling it outside an active edit is harmless descendant behaviour.

### Additional AI Info

Use `View.CancelPost` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

<small>Created 2026-07-15</small>
