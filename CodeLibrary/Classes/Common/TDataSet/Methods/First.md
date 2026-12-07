---
title: First
description: Moves to the first available record after resolving any pending edit through browse mode.
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, first, navigation, auto-post]
---

```Delphi
procedure First;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Moves to the first available record after resolving any pending edit through browse mode.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.First;
end;
```

### Usage

Moves to the first available record after resolving any pending edit through browse mode.

- Explicitly Post/Cancel first when implicit browse-mode resolution is unacceptable.
- On unidirectional datasets, First can reopen/re-execute the dataset and repeat external work.
- Do not interpret BOF alone as empty; use [`IsEmpty`](IsEmpty.md) or BOF and EOF together with Active context.

### Additional Technical Info

`First` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). Navigation has edit and event side effects; it is not a pure cursor assignment.

It runs before-scroll, handles unidirectional datasets by closing/reopening when not already at BOF, otherwise clears buffers, invokes descendant `InternalFirst`, fills forward buffers, sets BOF true, emits dataset-change and runs after-scroll.

For an empty dataset BOF and EOF can both be true.

#### Related members

[`Last`](Last.md) moves to the opposite boundary. [`MoveBy`](MoveBy.md), [`Next`](Next.md) and [`Prior`](Prior.md) navigate relatively.

### Additional AI Info

Use `Data.First` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

<small>Created 2026-07-15</small>
