---
title: AddItems
description: Appends field copies of every source address item, treating nil as a no-op and self-copy as duplication of the original entries.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, email-address, collection, copy, append]
---

```Delphi
procedure AddItems(AList: TIdEMailAddressList);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Target: TIdEMailAddressList;
  SampleSource: TIdEMailAddressList;
begin
  // Appends field copies of every source address item, treating nil as a no-op and self-copy as duplication of the original entries.
  // Run in an event with an email message.
  if Email = nil then Exit;
  Target := Email.CCList;
  if Target = nil then Exit;
  // Run in an event with an email message.
  if Email = nil then Exit;
  SampleSource := Email.Recipients;
  if SampleSource = nil then Exit;
  if Target <> SampleSource then
    Target.AddItems(SampleSource);
end;
```

### Usage

`AddItems` appends field copies of every source address item, treating nil as a no-op and self-copy as duplication of the original entries.

### Additional Technical Info

`AddItems` appends a new owned item for each entry present in `AList` at loop start, then calls `Assign` to copy its raw `Address` and `Name` fields.

| Parameter | Meaning |
|---|---|
| `AList` | Borrowed source list. Nil is accepted and produces no change. |

The method does not clear the destination. Existing entries remain before the appended copies. Source item objects are not transferred, reparented or retained; later edits to either list are independent.

Copying `Address` and `Name` directly preserves those two Strings more faithfully than round-tripping through formatted `Text`. Derived `User`, `Domain` and `Text` naturally reflect the copied fields.

Passing the destination itself is permitted by the exact loop behavior. Velox evaluates the original upper bound before iteration, so the method appends one copy of each originally present item and doubles `Count`; it does not loop forever. This is rarely intentional and can duplicate every recipient, so guard as shown.

The operation is non-transactional. Each iteration adds a blank destination item before assigning it. If allocation, collection notification or assignment raises, previous copies remain and the current newly added item can remain blank/partial. Nil is the only explicit no-op case.

A very large or self-copied list can expand message headers and recipients substantially. Neither list may be modified concurrently; source deletion/reordering during the loop is unsupported.

**Further reading**

- [Indy upstream: `TIdEMailAddressList.AddItems`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdEMailAddress.pas) - append-and-assign implementation.

### Additional AI Info

Generate `TIdEMailAddressList.AddItems` as a procedure call. Check its effect on the object or destination before using it as evidence of success. Use the example’s receiver and setup when adapting this member to a different event.

<small>Created 2026-07-15</small>
