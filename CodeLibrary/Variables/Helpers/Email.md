---
title: "Email"
description: "Read or update the email supplied to the current script."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - email
---

```Delphi
function Email: TIdMessage;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Return the subject when the event has an email message.
  Value := '';
  if Email <> nil then
    Value := Email.Subject;
end;
```

### Usage

Read or update the email supplied to the current script. Check that `Email` has a value before reading its subject, recipients or attachments.

### Additional Technical Info

Velox manages the message. Use `MessageParts` to inspect its parts when you need an attachment or a particular message body. See [TIdMessage](../../Classes/Mail/TIdMessage.md) for the available methods and properties.

### Additional AI Info

Check which event supplied Email before modifying recipients or attachments. If the task is to verify delivery, trace the actual send and match the received message.

<small>Created 2026-07-15</small>
