---
title: RecordCount
description: Returns the concrete active client dataset's materialized record count as an unsigned Cardinal, with lifecycle and sentinel-conversion caveats.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, recordcount, cardinal]
---

```Delphi
property RecordCount: Cardinal read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Read the concrete active client dataset's materialized record count as an unsigned Cardinal, with lifecycle and sentinel-conversion caveats.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.RecordCount;
end;
```

### Usage

`RecordCount` returns the active client dataset's materialized record count as an unsigned Cardinal, with lifecycle and sentinel-conversion caveats.

- Ensure the DataView is active and opened successfully.
- Do not use count as a stable record identifier or database `COUNT(*)` result independent of the client view.
- For simple traversal prefer EOF loops and avoid repeated count reads in hot paths.

### Additional Technical Info

`RecordCount` exposes the record count of the `TvxClientDataSet` owned by the concrete DataView.

SQL/CDS descendants return `FQuery.RecordCount`/`Query.RecordCount`. `TCustomClientDataSet.GetRecordCount` requires an active dataset and asks DSBase for the count.

It cannot represent negative sentinel values faithfully; under different range-check contexts such a value can raise or appear as a very large Cardinal. The concrete active client getter normally returns a non-negative count, but inactive access raises before a useful value is produced.

### Additional AI Info

Use `View.RecordCount` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
