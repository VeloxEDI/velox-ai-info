---
title: mfSeen
description: Represents IMAP Seen state and the read flag affected by Velox's non-PEEK full-message retrieval.
sidebar_position: 172
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, mail, imap, seen, read, flags]
---

```Delphi
mfSeen = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Message: TIdMessage;
  HasBeenSeen: Boolean;
begin
  // MfSeen represents IMAP Seen state and the read flag affected by Velox's non-PEEK full-message retrieval.
  // Read the message supplied to this event.
  Message := Email;
  if Message = nil then Exit;
  HasBeenSeen := mfSeen in Message.Flags;
  Value := HasBeenSeen;
end;
```

### Usage

`mfSeen` represents IMAP Seen state and the read flag affected by Velox's non-PEEK full-message retrieval.

### Additional Technical Info

`mfSeen` maps to IMAP `\Seen` and represents read state in the retrieved [`TIdMessage.Flags`](../../Classes/Mail/TIdMessage/Properties/Flags.md) snapshot.

**Velox retrieval quirk**

Velox first retrieves flags by UID, then downloads the full message with Indy's `UIDRetrieve`. That method explicitly uses the non-PEEK IMAP fetch path (`RFC822`, not `BODY.PEEK`), which asks the server to set `\Seen` as part of retrieval.

The full retrieval happens before Velox finishes sender, recipient and custom-script filtering. Consequently a message that is later skipped can already be marked Seen, regardless of the configured `AfterReceiving` action. Do not assume only successfully handled messages become read.

When `AfterReceiving` is Read, Velox initially skips messages whose fetched snapshot already contains `mfSeen`, then batches an explicit UID STORE add for handled UIDs. On a normal compliant server that final add is often redundant after non-PEEK retrieval, but it is still a separate command that can fail and affect the flow result.

**State boundaries**

- Local set assignment sends no IMAP command.
- Seen does not prove Velox processing succeeded, attachments were saved or a person read the content.
- A server/client can add or remove it concurrently, subject to permanent flags and policy.
- Use an external processing/audit key for exactly-once workflow decisions; read state alone is not a durable transaction marker.

**Related entries**

- [`mfRecent`](mfRecent.md) is session-managed arrival state, not unread state.
- [`mfDeleted`](mfDeleted.md) participates in Velox delete/move handling.
- [`TIdMessageFlagsSet`](../../Types/Sets/TIdMessageFlagsSet.md) documents local replacement and remote boundaries.

**Further reading**

- [RFC 3501 Seen and BODY.PEEK semantics](https://www.rfc-editor.org/rfc/rfc3501.html#section-6.4.5)
- [RFC 9051 FETCH command](https://www.rfc-editor.org/rfc/rfc9051.html#name-fetch-command)

### Additional AI Info

Choose `mfSeen` by the meaning of its [TIdMessageFlags](../../Types/Enumerations/TIdMessageFlags.md) member. Keep the name in generated scripts so a reviewer can check the selected option.

<small>Created 2026-07-15</small>
