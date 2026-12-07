---
title: TextPartCount
description: Returns the cached number of parts whose runtime PartType was mptText during the most recent CountParts scan.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, message-parts, text-parts, cached-count]
---

```Delphi
property TextPartCount: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Parts: TIdMessageParts;
begin
  // TextPartCount returns the cached number of parts whose PartType was mptText during the most recent CountParts scan.
  // Run in an event with an email message.
  if Email = nil then Exit;
  Parts := Email.MessageParts;
  if Parts = nil then Exit;
  Parts.CountParts;
  Value := Parts.TextPartCount;
end;
```

### Usage

`TextPartCount` returns the cached number of parts whose `PartType` was mptText during the most recent CountParts scan.

### Additional Technical Info

`TextPartCount` returns the collection's cached text-part count. [`CountParts`](../Methods/CountParts.md) resets the cache and increments it once for every item whose virtual `PartType` returns `mptText`.

Reading the property does not scan the collection. The cache initially contains zero and can be stale after additions, removals, assignments or metadata changes. Refresh immediately before reading when the result drives logic.

Classification is based on the native runtime class's `PartType`, not MIME `ContentType`. A text part can therefore count as text even when its headers contain a surprising or malformed media type. A nonempty Content-ID also contributes to Indy's separate hidden related-part count without removing it from this count.

**Further reading**

- [Indy upstream: `TIdMessageParts`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdMessageParts.pas) - cached field, property and classification loop.

### Additional AI Info

Read `TIdMessageParts.TextPartCount` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
