---
title: Insert
description: Invokes the concrete descendant's abstract operation to insert a string before a zero-based position.
sidebar_position: 15
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, insert, index, sorted]
---

```Delphi
procedure Insert(Index: Integer; S: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Add a status entry to a working list.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    if not Items.Sorted then
      Items.Insert(0, 'Heading');
    Value := Items.Text;
  finally
    Items.Free;
  end;
end;
```

### Usage

Invokes the string list's abstract operation to insert a string before a zero-based position.

- `Index = Count` is the append position; `Index > Count` and negative indexes are invalid.
- Do not call on a sorted `TStringList`.
- Saved numeric indexes after the insertion may now refer to different entries.

### Additional Technical Info

`Insert` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The base `TStrings` class has no storage implementation.

`TStringList.Insert` delegates to its pair insertion with a nil object, requires `0 <= Index <= Count`, and raises `EStringListError` when `Sorted=True`; sorted lists must use [`Add`](Add.md) so the comparison logic chooses the position.

It can allocate capacity and emits change notifications.

#### Related members

[`InsertObject`](InsertObject.md) inserts a paired object. [`Add`](Add.md) is appropriate when order is descendant-controlled. [`Delete`](Delete.md) shifts later indexes down.

### Additional AI Info

Generate `TStrings.Insert` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
