---
title: InsertObject
description: Inserts a string and TObject association at a requested index through the concrete list implementation.
sidebar_position: 16
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, insertobject, object-reference, sorted]
---

```Delphi
procedure InsertObject(Index: Integer; S: string; AObject: TObject);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  Context: TObject;
begin
  // Call InsertObject to insert a string and associated TObject reference at a requested zero-based index.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    Context := TComponent.Create(nil);
    try
      if not Items.Sorted then
        Items.InsertObject(0, 'Context', Context);
    finally
      Context.Free;
    end;
  finally
    Items.Free;
  end;
end;
```

### Usage

Call `InsertObject` to insert a string and associated `TObject` reference at a requested zero-based index. The object is not cloned, and later items shift position.

- Do not use this method on sorted `TStringList`; use [`AddObject`](AddObject.md).
- Decide and document who owns the object before associating it.
- Insertion shifts later indexes.

#### Usage guidance

- Do not use this method on sorted `TStringList`; use [`AddObject`](AddObject.md).
- Decide and document who owns the object before associating it.
- Insertion shifts later indexes.
- Other `TStrings` string lists can use the base two-step path and may be partially changed on setter failure.

### Additional Technical Info

`InsertObject` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The association remains subject to the descendant's ownership policy.

The base implementation calls virtual [`Insert`](Insert.md) and then sets [`Objects[Index]`](../Properties/Objects.md), so a failure in the second step can leave text inserted without the object.

For `TStringList`, the index range is `0..Count`, and `Sorted=True` raises instead of accepting an explicit position.

#### Related members

[`AddObject`](AddObject.md) lets the descendant choose the index. [`IndexOfObject`](IndexOfObject.md) searches associations by identity.

### Additional AI Info

Generate `TStrings.InsertObject` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
