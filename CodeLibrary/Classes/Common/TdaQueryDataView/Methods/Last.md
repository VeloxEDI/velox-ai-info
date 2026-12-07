---
title: Last
description: Positions the concrete client dataset on its last visible record after resolving pending edit state and any required descendant fetch work.
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, last, navigation]
---

```Delphi
procedure Last;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Positions the client dataset on its last visible record after resolving pending edit state and any required dataset fetch work.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.Last;
end;
```

### Usage

Positions the client dataset on its last visible record after resolving pending edit state and any required dataset fetch work.

- Explicitly post/cancel before moving when implicit edit resolution is undesirable.
- Do not treat “last” as a stable record identity; sorting/filtering/query configuration controls order.
- Re-read fields and boundary state after the call.

### Additional Technical Info

`Last` delegates to the `TvxClientDataSet` owned by the concrete DataView.

Both shipped descendants call `FQuery.Last`. The terminal dataset resolves pending edits through `CheckBrowseMode`, emits scroll events and positions on the last record visible under the current filter/master-detail range.

On an empty dataset both boundary flags remain true.

### Additional AI Info

Use `View.Last` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

<small>Created 2026-07-15</small>
