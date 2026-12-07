---
title: Count
description: Returns the concrete list's current number of valid zero-based string entries.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, count, index]
---

```Delphi
property Count: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  LastValue: string;
begin
  // Count returns the list's current number of valid zero-based string entries.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    LastValue := 'Ready';
    if Items.Count = 0 then
      LastValue := ''
    else
      LastValue := Items[Items.Count - 1];
    Value := LastValue;
  finally
    Items.Free;
  end;
end;
```

### Usage

`Count` returns the list's current number of valid zero-based string entries.

- Re-read Count when other code can mutate the list.
- Guard empty lists before calculating `Count - 1`.
- Do not iterate concurrently with mutation unless the workflow supplies external synchronisation.

### Additional Technical Info

`Count` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The base accessor is abstract and every storage-bearing descendant must implement it.

Valid indexed positions are `0` through `Count - 1`; a zero count means no valid index. The property is live and can change after add, insert, delete, clear, text/delimited assignment, load or event-driven mutation.

`Count` is not `Capacity`, a byte size or a character count.

#### Related members

[`Strings`](Strings.md) and [`Objects`](Objects.md) use this index range. [`Capacity`](Capacity.md) is allocation headroom.

### Additional AI Info

Read `TStrings.Count` from the current object. If a script needs to change it, trace the operation that produces the value. The Code Library also has `Count` on `TFields`, `TIdMIMEBoundary`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
