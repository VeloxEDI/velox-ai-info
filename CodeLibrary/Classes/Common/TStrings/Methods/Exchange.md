---
title: Exchange
description: Swaps two entries, keeping each string paired with its associated object reference.
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, exchange, reorder, objects]
---

```Delphi
procedure Exchange(Index1, Index2: Integer);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
begin
  // Exchange swaps two entries, keeping each string paired with its associated object reference.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    if Items.Count >= 2 then
      Items.Exchange(0, 1);
  finally
    Items.Free;
  end;
end;
```

### Usage

`Exchange` swaps two entries, keeping each string paired with its associated object reference.

- Preserve sorted invariants: do not exchange entries in a sorted list unless the list is immediately re-sorted and the intermediate state is acceptable.
- Object ownership does not change; pair association moves with the string.
- Invalid indexes raise before mutation in `TStringList`.

### Additional Technical Info

`Exchange` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). The virtual method can be implemented directly by the concrete descendant.

Both indexes must be within `0..Count-1`.

#### Related members

[`Move`](Move.md) relocates one pair by delete/insert. [`Strings`](../Properties/Strings.md) and [`Objects`](../Properties/Objects.md) expose the paired values.

### Additional AI Info

Generate `TStrings.Exchange` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

Preserve sorted invariants: do not exchange entries in a sorted list unless the list is immediately re-sorted and the intermediate state is acceptable.

<small>Created 2026-07-15</small>
