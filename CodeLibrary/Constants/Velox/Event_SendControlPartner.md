---
title: Event_SendControlPartner
description: Identifies Velox event type 43 for the partner-side control-message send routing intent.
sidebar_position: 39
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, event, routing, sendcontrolpartner]
---

```Delphi
Event_SendControlPartner = 43
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Use the event number in a numeric field.
  Value := Event_SendControlPartner;
end;
```

### Usage

`Event_SendControlPartner` identifies Velox event type 43 for the partner-side control-message send routing intent.

### Additional Technical Info

`Event_SendControlPartner` is the sparse Velox event identifier `43` for the partner-side control-message send routing intent. Its paired canonical script token is [`Event_SendControlPartner_String`](Event_SendControlPartner_String.md), `SendControlPartner`.

[`GetEventTypeCode`](../../Functions/Velox/GetEventTypeCode.md) converts the number to the native product token `SendControlPartner`; unknown numbers and Null return Null. [`GetEventTypeNum`](../../Functions/Velox/GetEventTypeNum.md) performs the reverse fixed lookup using case-insensitive, otherwise exact text.

The constant is a routing/category value, not an operation. Assigning it to a variable does not enqueue an event, send data, notify anyone, create or email a PDF, or update a database. Product consumers use numeric values in event-table rows and queries; the owning module, record lifecycle and transaction decide whether work is actually created, processed, retried or completed.

The numeric ranges group product intents but are not arithmetic. Only the 21 documented event values are valid; do not derive another event by adding an offset. Validate externally supplied values and retain the applicable company/partner/POD context.

Reading the constant is side-effect free.

### Additional AI Info

When binding the event type, check whether the destination expects a number or text. Use `Event_SendControlPartner` for the numeric key and [Event_SendControlPartner_String](Event_SendControlPartner_String.md) for the text value.

<small>Created 2026-07-15</small>
