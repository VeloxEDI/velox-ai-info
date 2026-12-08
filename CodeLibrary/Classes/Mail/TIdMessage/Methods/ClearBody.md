---
title: ClearBody
description: Destroys every owned MIME message part and then clears the separate preamble/body string list without changing header properties.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, message, clear-body, message-parts]
---

```Delphi
procedure ClearBody;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Message: TIdMessage;
begin
  // Destroys every owned MIME message part and then clears the separate preamble/body string list without changing header properties.
  // Read the message supplied to this event.
  Message := Email;
  if Message = nil then Exit;
  Message.ClearBody;
end;
```

### Usage

`ClearBody` destroys every owned MIME message part and then clears the separate preamble/body string list without changing header properties.

### Additional Technical Info

`ClearBody` first calls [`MessageParts`](../Properties/MessageParts.md)`.Clear`, then calls [`Body`](../Properties/Body.md)`.Clear`. MessageParts owns its items, so all text parts and attachments are destroyed. Any borrowed part/body assumptions must be discarded; received temporary attachment cleanup can also occur during destruction.

The Body list is the message-level plain body or MIME preamble, not the collection of `TIdText` bodies. Clearing one without the other would not remove all message content, which is why this method clears both.

Header and configuration state is not changed. ContentType, ContentTransferEncoding, Encoding, raw Headers, recipients and MIMEBoundary can therefore describe content that no longer exists until the caller resets or regenerates them. Use [`Clear`](Clear.md) when both header and body state must be reset.

The message-parts cached AttachmentCount/TextPartCount fields are not maintained by `TCollection.Clear`; they can remain stale even though `Count=0`. Call `MessageParts.CountParts` before reading those properties, or rely on [`GenerateHeader`](GenerateHeader.md), which recounts first.

The two clears are non-transactional: a destruction exception can prevent Body from being cleared. Cost is proportional to part cleanup plus body size, and concurrent access is unsupported.

**Further reading**

- [Indy upstream: `TIdMessage.ClearBody`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdMessage.pas) - exact two-step implementation.

### Additional AI Info

To rebuild just the message body, clear it before adding new parts. The previous headers and recipients still apply. If later logic uses attachment counts, recount the parts after clearing or rebuilding the message.

<small>Created 2026-07-15</small>
