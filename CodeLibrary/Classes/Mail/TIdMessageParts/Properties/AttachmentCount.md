---
title: AttachmentCount
description: Returns the cached number of parts whose runtime PartType was mptAttachment during the most recent CountParts scan.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, message-parts, attachments, cached-count]
---

```Delphi
property AttachmentCount: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Parts: TIdMessageParts;
begin
  // AttachmentCount returns the cached number of parts whose PartType was mptAttachment during the most recent CountParts scan.
  // Run in an event with an email message.
  if Email = nil then Exit;
  Parts := Email.MessageParts;
  if Parts = nil then Exit;
  Parts.CountParts;
  Value := Parts.AttachmentCount;
end;
```

### Usage

`AttachmentCount` returns the cached number of parts whose `PartType` was mptAttachment during the most recent CountParts scan.

### Additional Technical Info

`AttachmentCount` returns the collection's cached attachment count. [`CountParts`](../Methods/CountParts.md) resets the cache and increments it once for every item whose virtual `PartType` returns `mptAttachment`.

Reading this property does not inspect the collection. Its initial value is zero, and it can remain stale after parts are added, removed, reassigned or otherwise changed. Call `CountParts` immediately before reading whenever accuracy matters.

The count is independent of whether an attachment has a filename, Content-ID, readable backing stream/file or successfully encoded data. A related inline attachment can contribute both to this exposed count and to Indy's separate hidden related-part count.

**Further reading**

- [Indy upstream: `TIdMessageParts`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdMessageParts.pas) - field, property and `CountParts` implementation.

### Additional AI Info

Read `TIdMessageParts.AttachmentCount` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
