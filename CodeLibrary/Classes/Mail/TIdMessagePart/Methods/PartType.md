---
title: PartType
description: Returns the runtime part family's two-value classification used by message-part counting rather than deriving a MIME media type.
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, mail, message-part, classification, enumeration]
---

```Delphi
function PartType: TIdMessagePartType;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Part: TIdMessagePart;
begin
  // PartType returns the runtime part family's two-value classification used by message-part counting rather than deriving a MIME media type.
  // Run in an event with an email message.
  if Email = nil then Exit;
  if Email.MessageParts.Count = 0 then Exit;
  Part := Email.MessageParts.Items[0];
  if Part = nil then Exit;
  if Part.PartType = mptText then
    Value := 'text'
  else
    Value := 'attachment';
end;
```

### Usage

`PartType` returns the runtime part family's two-value classification used by message-part counting rather than deriving a MIME media type.

### Additional Technical Info

`PartType` is a virtual class function exposed to Velox Scripting as a callable method. Dispatch uses the runtime class.

| Result | Current runtime classes |
|---|---|
| `mptText` | [`TIdText`](../../TIdText.md) |
| `mptAttachment` | [`TIdAttachment`](../../TIdAttachment.md), `TIdAttachmentFile`, and the uninstantiable base implementation |

The result is structural, not inferred from [`ContentType`](../Properties/ContentType.md). A text part still returns `mptText` if its content type says `application/octet-stream`, and an attachment still returns `mptAttachment` if its header says `text/plain`.

`TIdMessageParts.CountParts` uses this exact two-value result to populate its cached text/attachment counts. Changing MIME metadata does not change the classification; only the concrete runtime class does.

The base class implementation returns `mptAttachment`, but exact `TIdMessagePart` construction raises, so scripts normally observe only concrete descendants. The borrowed part must remain alive; concurrent collection destruction is unsafe.

**Further reading**

- [Indy upstream: `TIdMessagePart.PartType`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdMessageParts.pas) - base classification and counting consumer.
- [Indy upstream: `TIdText.PartType`](https://github.com/IndySockets/Indy/blob/master/Lib/Protocols/IdText.pas) - text override.

### Additional AI Info

Resolve `PartType` on `TIdMessagePart` before selecting the arguments and return type. Use [TIdMessagePartType](../../../../Types/Enumerations/TIdMessagePartType.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
