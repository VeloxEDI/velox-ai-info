---
title: Insert
description: Appends a pending record at the end of the concrete client dataset and, for file/CDS views, writes hard-coded ID/master linkage fields.
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, insert, append, master-detail]
---

```Delphi
procedure Insert;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Call Insert to append a pending record to the query DataView's client dataset.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  View.Insert;
  View['Code'].AsString := 'A100';
  View.Post;
end;
```

### Usage

Call `Insert` to append a pending record to the query DataView's client dataset. File/CDS views also populate their configured ID and master-link fields.

- Assign at least the intended row values before calling `Post`.
- Do not reorder the generated ID fields of file/CDS views without reviewing the required field contract.
- Treat SQL-view insertion as client-buffer staging; database INSERT is generated later by the save workflow when configured.

### Additional Technical Info

Despite its name, `Insert` uses append-at-end semantics in both shipped descendants.

Each descendant returns immediately if `FQuery.State = dsInsert`; otherwise it calls `FQuery.Append`.

Entering insert alone does not make `Modified` true, and this DataView's [`Post`](Post.md) only posts when `Modified` is true. Appending can first resolve any prior edit through dataset browse-mode rules.

### Additional AI Info

Use `View.Insert` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Assign at least the intended row values before calling `Post`.

<small>Created 2026-07-15</small>
