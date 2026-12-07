---
title: FindLast
description: Restarts the descendant's backward find operation and moves to the last record accepted by its filter search.
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, findlast, filter, cursor]
---

```Delphi
function FindLast: Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Found: Boolean;
begin
  // FindLast restarts the dataset's backward find operation and moves to the last record accepted by its filter search.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.Filter := 'Status = ''Ready''';
  Found := Data.FindLast;
  Value := Found;
end;
```

### Usage

`FindLast` restarts the dataset's backward find operation and moves to the last record accepted by its filter search.

- Configure [`Filter`](../Properties/Filter.md) before calling and handle false explicitly.
- This is client-dataset filtering, not server SQL/order guarantee.
- The operation can fetch remaining provider data and invoke scroll events.

### Additional Technical Info

`FindLast` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It searches from EOF toward the beginning; it is not the same as [`Last`](Last.md), which ignores the find criterion.

Base modified `TDataSet.FindRecord` always returns false. On success it resynchronizes the main cursor and returns true; pending edit state is first resolved through browse mode.

When the live dataset itself is filtered, the active cursor is used.

#### Related members

[`FindPrior`](FindPrior.md) continues backward. [`FindFirst`](FindFirst.md) restarts forward.

### Additional AI Info

Use `Data.FindLast` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
