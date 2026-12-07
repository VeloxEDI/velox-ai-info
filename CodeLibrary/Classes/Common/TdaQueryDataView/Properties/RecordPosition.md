---
title: RecordPosition
description: Gets or sets the concrete client's one-based RecNo through an unsigned Cardinal wrapper, moving the cursor and resolving pending edits.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, recordposition, recno, cursor]
---

```Delphi
property RecordPosition: Cardinal read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Gets or sets the concrete client's one-based RecNo through an unsigned Cardinal wrapper, moving the cursor and resolving pending edits.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.RecordPosition := 2;
end;
```

### Usage

`RecordPosition` gets or sets the client's one-based RecNo through an unsigned Cardinal function, moving the cursor and resolving pending edits.

- Use stable business keys plus `Locate` for durable targeting.
- Restrict assignments to `1..RecordCount` on an active view.
- Explicitly post/cancel before repositioning when implicit browse-mode resolution is undesirable.

### Additional Technical Info

`RecordPosition` is a DataView wrapper over `TvxClientDataSet.RecordPosition`, which is implemented with the dataset's `RecNo`.

Setting a different value calls browse-mode resolution, before-scroll, DSBase `MoveToSeqNo`, resynchronization and after-scroll.

That sentinel cannot be represented faithfully and can raise or convert to a large Cardinal depending on range checks. Position is not a key: insertion, deletion, sorting, filtering and master-detail changes can renumber it.

### Additional AI Info

Use `View.RecordPosition` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `RecordPosition` on `TvxClientDataSet`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
