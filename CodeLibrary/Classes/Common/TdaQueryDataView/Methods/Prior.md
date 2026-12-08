---
title: Prior
description: Moves the concrete client dataset one visible record backward after resolving pending edit state through normal browse-mode rules.
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, prior, navigation]
---

```Delphi
procedure Prior;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Prior moves the client dataset one visible record backward after resolving pending edit state through normal browse-mode rules.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  if not View.BOF then
    View.Prior;
end;
```

### Usage

`Prior` moves the client dataset one visible record backward after resolving pending edit state through normal browse-mode rules.

- Explicitly post/cancel pending work when navigation side effects must be controlled.
- Re-read fields after movement.
- Use a stable key rather than repeated relative movement when exact restoration matters.

### Additional Technical Info

`Prior` is the backward navigation wrapper for concrete query/file DataViews.

The hidden base is empty. Moving before the first record sets BOF.

It does not rerun the query or change sorting/filter rules.

### Additional AI Info

Use `View.Prior` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Use a stable key rather than repeated relative movement when exact restoration matters.

<small>Created 2026-07-15</small>
