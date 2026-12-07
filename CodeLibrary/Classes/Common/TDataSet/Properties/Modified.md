---
title: Modified
description: Reports whether the current edit or insert record buffer has been changed since entering/resetting that state.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, modified, edit-buffer, dirty]
---

```Delphi
property Modified: Boolean read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Modified reports whether the current edit or insert record buffer has been changed since entering/resetting that state.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  if Data.Modified then
    Data.Post
  else
    Data.Cancel;
end;
```

### Usage

`Modified` reports whether the current edit or insert record buffer has been changed since entering/resetting that state.

- Read only in the context of the current pending record.
- Do not use it to decide whether an entire flow/database transaction has changes.
- Validation can still fail even when Modified is true.

### Additional Technical Info

`Modified` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It is not a dataset-wide change log or database dirty indicator.

Field edits/data events set it, while insert completion, Post, Cancel and temporary state transitions reset it.

`TvxClientDataSet` normally sets `LogChanges=False` after opening outside data-edit mode, so Modified must not be confused with the client dataset's update log.

#### Related members

[`Edit`](../Methods/Edit.md), [`Post`](../Methods/Post.md) and [`Cancel`](../Methods/Cancel.md) define its lifecycle.

### Additional AI Info

Use `Data.Modified` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md). Read the property when tracing the current value.

<small>Created 2026-07-15</small>
