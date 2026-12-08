---
title: DeleteAll
description: Empties every record from the concrete view's client dataset with controls suppressed; it does not execute SQL DELETE against a source table.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, deleteall, emptydataset]
---

```Delphi
procedure DeleteAll;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Empties every record from the concrete view's client dataset with controls suppressed.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.DeleteAll;
end;
```

### Usage

`DeleteAll` empties every record from the view's client dataset with controls suppressed; it does not execute SQL DELETE against a source table.

- Use only when the owning flow intends to rebuild the entire in-memory view.
- Never present it as a database purge or rely on it for source-system deletion.
- Re-establish cursor assumptions and dependent detail data after the call.

### Additional Technical Info

`DeleteAll` destructively clears the current in-memory record set of a query/file DataView.

`EmptyDataSet` clears the client dataset efficiently rather than iterating the public `Delete` method.

It can remove every staged/generated output record and invalidate current record/field references and master-detail views.

### Additional AI Info

Use `View.DeleteAll` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Use only when the owning flow intends to rebuild the entire in-memory view.

<small>Created 2026-07-15</small>
