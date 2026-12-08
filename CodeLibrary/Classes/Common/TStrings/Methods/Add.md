---
title: Add
description: Adds one string through the concrete list implementation and returns the zero-based index assigned to it.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tstrings, add, index]
---

```Delphi
function Add(S: string): Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: TStringList;
  AddedAt: Integer;
begin
  // Add a status entry to a working list.
  Items := TStringList.Create;
  try
    Items.Add('Ready');
    AddedAt := Items.Add('Ready');
    Value := AddedAt;
  finally
    Items.Free;
  end;
end;
```

### Usage

Call `Add` to place one string in the list and receive its resulting zero-based index. Use the returned index rather than assuming the item remains at the previous end, particularly for a sorted list.

- Adding changes the list and can fire `OnChanging`/`OnChange` unless updates are batched.
- Allocation, duplicate-policy and event-handler exceptions propagate; the list may already have changed if string list code fails after insertion.

#### Usage guidance

- Use the returned index instead of assuming append position.
- Adding changes the list and can fire `OnChanging`/`OnChange` unless updates are batched.
- Allocation, duplicate-policy and event-handler exceptions propagate; the list may already have changed if string list code fails after insertion.
- The text is copied as a managed string. It is not parsed as a name/value pair unless accessed later through name/value properties.

### Additional Technical Info

`Add` is declared by hidden ancestor `TStrings` and is normally used through a concrete visible descendant such as [`TStringList`](../../../Lists/TStringList.md). It returns the position actually chosen by the concrete list; that position is not guaranteed to equal the old count when a descendant sorts or rejects duplicates.

Concrete descendants can override `Add`; `TStringList` does so to honour `Sorted`, `Duplicates`, `CaseSensitive` and comparison settings.

#### Related members

[`Append`](Append.md) calls `Add` and discards the index. [`AddObject`](AddObject.md) also associates an object. [`Count`](../Properties/Count.md) reports the live entry count.

### Additional AI Info

Resolve `Add` on `TStrings` before selecting the arguments and return type. The Code Library also has `Add` on `TIdEMailAddressList`, `TIdMessageParts`. Use the receiver’s declaration to choose the call.

Use the returned index instead of assuming append position.

<small>Created 2026-07-15</small>
