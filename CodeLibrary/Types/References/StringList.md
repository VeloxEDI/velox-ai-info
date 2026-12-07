---
title: StringList
description: "Aliases TStringList without constructing, cloning, sorting, synchronising, or changing ownership of the mutable collection."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, reference, alias, stringlist, collection, ownership]
---

```Delphi
StringList = TStringList
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Names: StringList;
begin
  // Aliases TStringList without constructing, cloning, sorting, synchronising, or changing ownership of the mutable collection.
  Names := TStringList.Create;
  try
    Names.Add('Alpha');
    Names.Add('Beta');
    // Consume Names while this procedure still owns it.
  finally
    Names.Free;
    Names := nil;
  end;
end;
```

### Usage

Aliases TStringList without constructing, cloning, sorting, synchronising, or changing ownership of the mutable collection.

#### Identity and ownership

Assignment copies only the object reference. Every alias sees the same strings, associated object references, capacity, ordering flags and event handlers. Adding, deleting, sorting or clearing through one variable changes the same collection observed through all others. Indexes shift as the list changes.

Ownership follows the producer:

- `TStringList.Create` returns a script-owned list that must normally be freed in `finally`;
- a list exposed by a host object or function can be borrowed and must not be freed unless its page explicitly transfers ownership;
- freeing the list invalidates every alias, iterator assumption and borrowed entry reference; and
- the script-exposed constructor does not own objects stored in the list, so freeing or deleting an entry does not free its associated `TObject`.

The alias adds no nil check. Calling a member through nil fails. Setting the local owner variable to nil after `Free` does not clear other references to the released object.

### Additional Technical Info

`StringList` is installed during every Velox script compilation with `AddTypeCopyN('StringList', 'TStringList')`. It is compile-time-equivalent to [`TStringList`](../../Classes/Lists/TStringList.md), not a constructor, immutable sequence, array conversion or collection copy.

**Related Code Library entries**

- [TStringList](../../Classes/Lists/TStringList.md) - complete public class, sorting, events and ownership behavior.
- [TStringArray](../Arrays/TStringArray.md) - independent dynamic array of copied String values.

### Additional AI Info

When choosing a companion entry for `StringList`, consider [TStringList](../../Classes/Lists/TStringList.md) — implements a caller-owned mutable string and object-pair list with searching, sorting, duplicate policy and change events.

<small>Created 2026-07-15</small>
