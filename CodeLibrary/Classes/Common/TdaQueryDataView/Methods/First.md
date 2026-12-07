---
title: First
description: Positions the concrete client dataset on its first visible record after resolving any pending edit through normal browse-mode rules.
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, first, navigation]
---

```Delphi
procedure First;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Positions the client dataset on its first visible record after resolving any pending edit through normal browse-mode rules.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.First;
end;
```

### Usage

Positions the client dataset on its first visible record after resolving any pending edit through normal browse-mode rules.

- Explicitly post/cancel before navigation when implicit edit resolution would be surprising.
- Re-read field values after the call.
- Do not use `First` as a refresh; refresh/query lifecycle is separate.

### Additional Technical Info

`First` delegates cursor positioning to the concrete DataView's `TvxClientDataSet`.

Both visible descendants call `FQuery.First`. The terminal dataset method calls `CheckBrowseMode`, which can post a modified pending edit or cancel an unmodified one, sends scroll events, resets to the beginning and fetches the first visible record. Filters and master/detail ranges determine which record is first.

On an empty view it leaves BOF and EOF true. Event and provider errors propagate, and event handlers can add further effects.

### Additional AI Info

Use `View.First` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

<small>Created 2026-07-15</small>
