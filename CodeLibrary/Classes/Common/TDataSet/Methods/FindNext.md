---
title: FindNext
description: Continues a descendant filter search forward from the prior find/current cursor and moves to the next match.
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, findnext, filter, cursor]
---

```Delphi
function FindNext: Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Found: Boolean;
begin
  // FindNext continues a dataset filter search forward from the prior find/current cursor and moves to the next match.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Found := Data.FindNext;
  Value := Found;
end;
```

### Usage

`FindNext` continues a dataset filter search forward from the prior find/current cursor and moves to the next match.

- Normally call after [`FindFirst`](FindFirst.md) or another successful forward find.
- Stop on false and do not assume the current cursor still identifies the last match in every filtering mode.
- Filter text is local expression syntax, not SQL.

### Additional Technical Info

`FindNext` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It relies on state established by the concrete descendant's find implementation.

Base `TDataSet` returns false because `FindRecord` is a stub. `TCustomClientDataSet` reuses or synchronizes its find cursor, moves one record forward under the configured filter and, on success, resynchronizes the active cursor and sets `Found=True`.

#### Related members

[`FindPrior`](FindPrior.md) moves backward; [`FindFirst`](FindFirst.md) restarts the sequence.

### Additional AI Info

Use `Data.FindNext` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). The Code Library also has `FindNext` on `TNativeXML`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
