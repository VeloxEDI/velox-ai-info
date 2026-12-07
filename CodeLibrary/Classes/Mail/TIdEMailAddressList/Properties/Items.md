---
title: Items
description: Indexes borrowed list-owned items, while assignment copies Address and Name into the existing destination object instead of replacing it.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, email-address, collection, index, assign]
---

```Delphi
property Items[Index: Integer]: TIdEMailAddressItem read write; default;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TIdEMailAddressList;
  Target: TIdEMailAddressList;
begin
  // Indexes borrowed list-owned items, while assignment copies Address and Name into the existing destination object instead of replacing it.
  // Run in an event with an email message.
  if Email = nil then Exit;
  SampleSource := Email.Recipients;
  if SampleSource = nil then Exit;
  // Run in an event with an email message.
  if Email = nil then Exit;
  Target := Email.CCList;
  if Target = nil then Exit;
  if (SampleSource.Count > 0) and (Target.Count > 0) then
    Target.Items[0] := SampleSource.Items[0];
end;
```

### Usage

Indexes borrowed list-owned items, while assignment copies Address and Name into the existing destination object instead of replacing it.

### Additional Technical Info

`Items` is the zero-based default indexed property of [`TIdEMailAddressList`](../../TIdEMailAddressList.md).

| Component | Meaning |
|---|---|
| `Index` | Existing position from `0` through `Count - 1`. Out-of-range access raises through collection list. |
| Read result | Borrowed `TIdEMailAddressItem` owned by this list. |
| Assigned value | Borrowed source item whose fields are copied into the existing destination item. |

Reading does not clone or transfer ownership. The reference becomes invalid when the item is deleted, the list is cleared, [`EMailAddresses`](EMailAddresses.md) replaces the list, or the list/owning message is destroyed. Insertions/deletions can change its `Index`.

#### Assignment copies; it does not replace

The setter delegates to `TCollection.SetItem`, which calls `Assign` on the existing item at `Index`. `TIdEMailAddressItem.Assign` copies raw `Address` and `Name` when the source has the same type.

The destination object keeps its identity, collection ownership, ID and index. The source stays in its own collection. Later edits are independent. Assigning the same object to itself is harmless field self-copy.

The item's `Assign` override and raw field setters do not call inherited `Changed`. The destination content can therefore change without the list owner receiving a normal item-change notification.

A nil or incompatible source reaches inherited assignment and raises rather than clearing the destination. Index validation occurs before assignment. Address/Name assignment is not an insertion and does not change `Count`.

This copy contract is similar to [`AddItems`](../Methods/AddItems.md), but it overwrites one existing item's content rather than appending. [`SortByDomain`](../Methods/SortByDomain.md) uses a different route: it swaps and reparses formatted `Text`, so retained objects keep identity while content changes.

Assignment copies managed Strings proportional to their length and can trigger collection change behavior; failures propagate without an explicit transaction.

It does not transfer objects or send mail.

**Further reading**

- [Indy upstream: `TIdEMailAddressList.Items`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdEMailAddress.pas) - typed getter/setter and item Assign override.

### Additional AI Info

Bind `Items` to the `TIdEMailAddressList` instance used by the surrounding operation. The Code Library also has `Items` on `TIdMessageParts`, `TJSONArray`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
