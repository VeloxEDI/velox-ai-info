---
title: Add
description: Appends a blank list-owned email-address item and returns a borrowed reference for immediate population.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, email-address, collection, add, ownership]
---

```Delphi
function Add: TIdEMailAddressItem;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Item: TIdEMailAddressItem;
  Recipients: TIdEMailAddressList;
begin
  // Appends a blank list-owned email-address item and returns a borrowed reference for immediate population.
  // Run in an event with an email message.
  if Email = nil then Exit;
  Recipients := Email.Recipients;
  if Recipients = nil then Exit;
  Item := Recipients.Add;
  Item.Address := 'queue@example.invalid';
  Item.Name := 'Processing Queue';
end;
```

### Usage

Appends a blank list-owned email-address item and returns a borrowed reference for immediate population.

### Additional Technical Info

`Add` calls the inherited collection insertion and returns the new entry cast as [`TIdEMailAddressItem`](../../TIdEMailAddressItem.md). The item is appended at index `Count - 1` with empty `Address` and `Name` fields.

The list owns the item from the instant insertion succeeds. The return is borrowed; do not free it. It remains valid until the list deletes/clears it or the list/owning message is destroyed. Later collection edits can change its `Index`, and [`SortByDomain`](SortByDomain.md) can change its address/name content without moving the object.

Populate either raw `Address`/`Name` fields or the combined `Text` parser after adding. If subsequent assignment fails, the new blank or partially populated item remains in the list because the method and property writes are not a transaction. When atomicity matters, catch the error and delete/clear the incomplete entry through the owning collection policy.

The method does not enforce uniqueness, address syntax, recipient count, allowed domains or deliverability. Adding the same address multiple times creates distinct owned items. It also does not send or encode a message.

Collection change notifications can run synchronously and propagate exceptions according to the native owner.

**Further reading**

- [Indy upstream: `TIdEMailAddressList.Add`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdEMailAddress.pas) - typed wrapper over owned-collection insertion.

### Additional AI Info

Resolve `Add` on `TIdEMailAddressList` before selecting the arguments and return type. The Code Library also has `Add` on `TIdMessageParts`, `TvxMappingItem`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
