---
title: Last
description: Moves to the last available record after enforcing bidirectional navigation and resolving pending edits.
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, last, navigation, full-fetch]
---

```Delphi
procedure Last;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Moves to the last available record after enforcing bidirectional navigation and resolving pending edits.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.Last;
end;
```

### Usage

Moves to the last available record after enforcing bidirectional navigation and resolving pending edits.

- Do not call only to calculate a count unless full-fetch cost is intended.
- Explicitly resolve edits when implicit Post/Cancel is unacceptable.
- Unidirectional datasets raise.

### Additional Technical Info

`Last` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). On fetch-on-demand descendants it can force retrieval of all remaining rows.

The compiled base calls `CheckBiDirectional`, `CheckBrowseMode`, before-scroll, clears buffers, invokes descendant `InternalLast`, loads prior records, then sets EOF true, emits dataset-change and runs after-scroll. `TCustomClientDataSet.InternalLast` calls `CheckProviderEOF` before moving its DS cursor to EOF.

Other descendants can perform expensive remote fetch during Last.

#### Related members

[`First`](First.md) moves to the first record. [`RecordCount`](../Properties/RecordCount.md) can become complete only after full fetch in generic datasets.

### Additional AI Info

Use `Data.Last` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
