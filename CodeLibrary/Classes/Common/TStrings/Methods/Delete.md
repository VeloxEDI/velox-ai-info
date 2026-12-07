---
title: Delete
description: Invokes the concrete descendant's abstract operation to remove the entry at a zero-based index.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, delete, index, ownership]
---

```Delphi
procedure Delete(Index: Integer);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Delete invokes the string list's abstract operation to remove the entry at a zero-based index.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    if Items.Count > 0 then
      Items.Delete(0);
  finally
    Items.Free;
  end;
end;
```

### Usage

`Delete` invokes the string list's abstract operation to remove the entry at a zero-based index.

- Validate indexes against the live [`Count`](../Properties/Count.md); deletion shifts every later index down by one.
- Any saved reference to the deleted string entry becomes stale. An associated borrowed object remains independently owned elsewhere.
- In an owning string list, object destruction can raise after the entry was removed.

### Additional Technical Info

`Delete` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). Index validation, object lifetime and notification behaviour come from the concrete list.

`TStringList.Delete` requires `0 <= Index < Count`, emits a changing notification, removes the managed string/object pair, compacts later entries, optionally frees the associated object when the native list owns objects, then emits changed.

#### Related members

[`Clear`](Clear.md) removes all entries. [`Move`](Move.md) internally detaches an object before deleting its old entry. [`Objects`](../Properties/Objects.md) exposes associations.

### Additional AI Info

Generate `TStrings.Delete` as a procedure call. Check its effect on the object or destination before using it as evidence of success. The Code Library also has `Delete` on `TJSONArray`, `TJSONObject`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
