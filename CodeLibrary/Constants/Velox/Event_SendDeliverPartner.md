---
title: Event_SendDeliverPartner
description: Identifies Velox event type 45 for the partner-side delivery-send routing intent.
sidebar_position: 41
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, event, routing, senddeliverpartner]
---

```Delphi
Event_SendDeliverPartner = 45
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Use the event number in a numeric field.
  Value := Event_SendDeliverPartner;
end;
```

### Usage

`Event_SendDeliverPartner` identifies Velox event type 45 for the partner-side delivery-send routing intent.

### Additional Technical Info

`Event_SendDeliverPartner` is the sparse Velox event identifier `45` for the partner-side delivery-send routing intent. Its paired canonical script token is [`Event_SendDeliverPartner_String`](Event_SendDeliverPartner_String.md), `SendDeliverPartner`.

[`GetEventTypeCode`](../../Functions/Velox/GetEventTypeCode.md) converts the number to the native product token `SendDeliverPartner`; unknown numbers and Null return Null. [`GetEventTypeNum`](../../Functions/Velox/GetEventTypeNum.md) performs the reverse fixed lookup using case-insensitive, otherwise exact text.

The constant is a routing/category value, not an operation. Assigning it to a variable does not enqueue an event, send data, notify anyone, create or email a PDF, or update a database. Product consumers use numeric values in event-table rows and queries; the owning module, record lifecycle and transaction decide whether work is actually created, processed, retried or completed.

The numeric ranges group product intents but are not arithmetic. Only the 21 documented event values are valid; do not derive another event by adding an offset. Validate externally supplied values and retain the applicable company/partner/POD context.

Reading the constant is side-effect free.

### Additional AI Info

When binding the event type, check whether the destination expects a number or text. Use `Event_SendDeliverPartner` for the numeric key and [Event_SendDeliverPartner_String](Event_SendDeliverPartner_String.md) for the text value.

<small>Created 2026-07-15</small>
