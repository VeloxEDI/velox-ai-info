---
title: Empty
description: Returns DataPipelines[0].EOF rather than testing record count, so it also reports true when a non-empty cursor is positioned after the last row.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, empty, eof, quirk]
---

```Delphi
property Empty: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Read DataPipelines[0].EOF rather than testing record count, so it also reports true when a non-empty cursor is positioned after the last row.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := not View.Empty;
end;
```

### Usage

Returns DataPipelines[0].EOF rather than testing record count, so it also reports true when a non-empty cursor is positioned after the last row.

- Treat it as “no current record because pipeline EOF”, not “record count is zero”.
- For existence, rewind and inspect boundary flags or use an active [`RecordCount`](RecordCount.md) when its cost/semantics are acceptable.
- Never use this property to decide whether destructive initialization is safe without considering cursor position.

### Additional Technical Info

`Empty` is a misleadingly named convenience property. It tests the pipeline's EOF flag, not whether zero records exist.

Therefore it is true for an actually empty view and for any non-empty view positioned after its last visible record. Calling [`Last`](../Methods/Last.md) leaves a valid last record and normally EOF false, while calling [`Next`](../Methods/Next.md) past it makes `Empty` true without deleting anything.

It dereferences pipeline index zero with no guard, so an uninitialized view can raise. It can also differ momentarily from the descendant [`EOF`](EOF.md) property if the ReportBuilder pipeline and dataset cursor are not synchronized.

### Additional AI Info

Use `View.Empty` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
