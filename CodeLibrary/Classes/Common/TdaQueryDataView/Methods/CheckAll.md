---
title: CheckAll
description: Concatenates every pipeline field's AsString value in field order as a fast change hint, without names, lengths, separators or null markers.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, change-detection, concatenation]
---

```Delphi
function CheckAll: string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // Concatenates every pipeline field's AsString value in field order as a fast change hint, without names, lengths, separators or null markers.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.CheckAll;
end;
```

### Usage

`CheckAll` concatenates every pipeline field's AsString value in field order as a fast change hint, without names, lengths, separators or null markers.

- Use only as a fast, process-local change input where collision risk is acceptable.
- For durable identity or audit, serialize field names, types, null markers and lengths canonically before hashing.
- Ensure the view has a pipeline and active fields; missing pipeline/index/conversion errors propagate.

### Additional Technical Info

`CheckAll` builds the string used as input by some `Hash.HasChanged` workflows. It is not itself a cryptographic hash or an unambiguous record serialization.

The base implementation lazily creates one `TvxStringAppend` with initial capacity 400, resets its position, reads `DataPipelines[0].FieldCount`, and appends `FieldByIndex(i).AsString` for every field in collection order. It returns the builder's current data.

Values `('AB','C')` and `('A','BC')` therefore produce the same text; null and empty string commonly both contribute nothing. Field reordering changes the result.

### Additional AI Info

Use `View.CheckAll` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `CheckAll` on `TvxClientDataSet`. Use the receiver’s declaration to choose the call.

Use only as a fast, process-local change input where collision risk is acceptable.

<small>Created 2026-07-15</small>
