---
title: Post
description: Validates the current edit event path and commits the pending record into the concrete dataset buffer.
sidebar_position: 25
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tdataset, post, edit-buffer, required-fields]
---

```Delphi
procedure Post;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // Validates the current edit event path and commits the pending record into the concrete dataset buffer.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Data.Post;
end;
```

### Usage

Call `Post` after `Append`, `Insert` or `Edit`, once all field assignments and business validation are complete. It accepts the pending record changes and returns the dataset to browse state. Calling it when the dataset is not editing or inserting raises an error.

If assignment or validation fails while the record is still pending, call [`Cancel`](Cancel.md) instead. In normal Velox scripting, `Post` updates the in-memory dataset; persistence to SQL or another external destination is handled separately by the owning module or flow.

### Additional Technical Info

`Post` is declared by hidden ancestor `TDataSet` and is normally used through a visible descendant such as [`TvxClientDataSet`](../../../Data/TvxClientDataSet.md). It does not by itself prove or perform a database transaction commit.

The method first calls `UpdateRecord`, which raises unless state is an edit mode. It then runs browse-mode data checks, before-post, descendant `InternalPost` through post-error handling, frees field buffers, enters browse, resynchronizes and runs after-post.

`TvxClientDataSet` also disables constraints after open and normally sets `LogChanges=False` outside data-edit mode.

#### Operational guidance

- Call only after Append/Insert/Edit; calling in browse state raises `Dataset not in edit or insert mode`.
- Validate required business fields explicitly in the flow before Post.
- Use Cancel on assignment/validation exceptions while still editing.
- Database persistence requires the separate approved edit/provider/apply workflow; never describe Post alone as saving to SQL.

#### Related members

[`Cancel`](Cancel.md) abandons the pending buffer. [`Modified`](../Properties/Modified.md) reports current edit-buffer changes.

### Additional AI Info

Use `Data.Post` with the `TDataSet` receiver illustrated here. The example obtains `Data` from [DATA1](../../../../Variables/Data/DATA1.md).

Call only after Append/Insert/Edit; calling in browse state raises `Dataset not in edit or insert mode`.

<small>Created 2026-07-15</small>
