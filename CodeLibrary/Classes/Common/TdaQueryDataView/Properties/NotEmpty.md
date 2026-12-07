---
title: NotEmpty
description: Returns the exact inverse of DataPipelines[0].EOF, meaning “pipeline not at EOF” rather than proving the view contains any records.
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, notempty, eof, quirk]
---

```Delphi
property NotEmpty: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Read the exact inverse of DataPipelines[0].EOF, meaning “pipeline not at EOF” rather than proving the view contains any records.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.NotEmpty;
end;
```

### Usage

`NotEmpty` returns the exact inverse of DataPipelines[0].EOF, meaning “pipeline not at EOF” rather than proving the view contains any records.

- Read it as “a forward-loop current row may be available”, not “records exist somewhere in the view”.
- Rewind with `First` before using it as a current-row guard after arbitrary navigation.
- Use explicit existence logic for decisions that must distinguish an exhausted cursor from a zero-row result.

### Additional Technical Info

`NotEmpty` is exactly `not DataPipelines[0].EOF`; it is the inverse of [`Empty`](Empty.md), including that property's cursor-state limitation.

It returns false for an empty view and also for a non-empty view whose pipeline has advanced after the last row. It returns true only while the pipeline is not at EOF.

The property assumes pipeline index zero exists and can raise during incomplete initialization.

### Additional AI Info

Use `View.NotEmpty` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
