---
title: mpHigh
description: Selects Indy's high mail-priority hint, generating urgent/high text headers and numeric X-Priority 2.
sidebar_position: 174
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, mail, indy, priority, high]
---

```Delphi
mpHigh = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Message: TIdMessage;
begin
  // MpHigh selects Velox's high mail-priority hint, generating urgent/high text headers and numeric X-Priority 2.
  // Read the message supplied to this event.
  Message := Email;
  if Message = nil then Exit;
  Message.Priority := mpHigh;
end;
```

### Usage

`mpHigh` selects Velox's high mail-priority hint, generating urgent/high text headers and numeric X-Priority 2.

### Additional Technical Info

`mpHigh` is the second-highest [`TIdMessagePriority`](../../Types/Enumerations/TIdMessagePriority.md) member. During normal header generation Indy emits:

| Header | Value |
|---|---|
| `Priority` | `urgent` |
| `X-Priority` | `2` |
| `Importance` | `high` |

**Behavior and boundaries**

- `mpHigh` differs from [`mpHighest`](mpHighest.md) only in numeric `X-Priority` (`2` versus `1`).
- The headers are advisory display/classification hints. They do not raise Velox queue priority, accelerate SMTP, change retry policy or guarantee recipient behavior.
- It is independent of IMAP [`mfFlagged`](mfFlagged.md), which is mailbox state rather than a message header.
- Raw generated priority headers are overwritten during generation. Later `ExtraHeaders` can add duplicates or contradictions, so use one mechanism.

**Input and round trips**

Indy preserves `mpHigh` only when the first recognized priority header supplies numeric token `2`, normally `X-Priority`. Text containing `urgent` or `high` maps to `mpHighest`. If an intermediary removes `X-Priority` but leaves `Priority: urgent` or `Importance: high`, loading then saving the message can change the generated number from 2 to 1.

**Related entries**

- [`mpHighest`](mpHighest.md) emits numeric level 1.
- [`mpNormal`](mpNormal.md) removes generated priority headers.
- [`TIdMessage.Priority`](../../Classes/Mail/TIdMessage/Properties/Priority.md) documents parsing precedence.

**Further reading**

- [RFC 5322 optional fields](https://www.rfc-editor.org/rfc/rfc5322.html#section-3.6.8)
- [RFC 6648 on X- prefixes](https://www.rfc-editor.org/rfc/rfc6648.html)

### Additional AI Info

Choose `mpHigh` by the meaning of its [TIdMessagePriority](../../Types/Enumerations/TIdMessagePriority.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TIdMessage.Priority](../../Classes/Mail/TIdMessage/Properties/Priority.md).

<small>Created 2026-07-15</small>
