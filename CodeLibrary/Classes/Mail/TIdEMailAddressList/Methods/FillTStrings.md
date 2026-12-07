---
title: FillTStrings
description: Appends every item's formatted Text to a caller-owned string list without clearing, batching or checking for nil.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, email-address, strings, append, formatting]
---

```Delphi
procedure FillTStrings(AStrings: TStrings);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Addresses: TIdEMailAddressList;
  Lines: TStrings;
begin
  // FillTStrings appends every item's formatted Text to a caller-owned string list without clearing, batching or checking for nil.
  // Run in an event with an email message.
  if Email = nil then Exit;
  Addresses := Email.Recipients;
  if Addresses = nil then Exit;
  Lines := TStringList.Create;
  try
    Lines.Add('Ready');
    Lines.Clear;
    Addresses.FillTStrings(Lines);
  finally
    Lines.Free;
  end;
end;
```

### Usage

`FillTStrings` appends every item's formatted Text to a caller-owned string list without clearing, batching or checking for nil.

### Additional Technical Info

`FillTStrings` iterates the address list in current order and calls `AStrings.Add(Item.Text)` for each entry.

| Parameter | Meaning |
|---|---|
| `AStrings` | Borrowed mutable target. It must be non-nil; the method neither clears nor frees it. |

Existing target strings remain, so the method appends rather than replaces. Clear explicitly first when replacement is intended, as in the example. In contrast, [`GetDomains`](GetDomains.md) always clears its target.

Each added value is the item's formatted [`Text`](../../TIdEMailAddressItem/Properties/Text.md), not raw `Address`. Display names, angle brackets and quoting can therefore appear. Formatter quirks—including the local-part period shortcut—remain applicable; output is not an address-validity verdict.

There is no nil check and no `BeginUpdate`/`EndUpdate` wrapper. A nil target raises on the first dereference. A concrete `TStringList` can fire its change callbacks for each addition unless the caller brackets this call in an update. Its `Sorted`, `Duplicates` and case/locale settings can reorder, ignore or reject added values instead of preserving a simple one-for-one append.

The operation is non-transactional. Formatting, allocation, duplicate-policy or target callback exceptions propagate after any earlier values have already been appended. The address source is not modified.

**Further reading**

- [Indy upstream: `TIdEMailAddressList.FillTStrings`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdEMailAddress.pas) - exact append loop.

### Additional AI Info

Generate `TIdEMailAddressList.FillTStrings` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
