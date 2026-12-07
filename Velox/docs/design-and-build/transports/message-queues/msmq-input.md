---
title: "Configure MSMQ input"
description: "Configure Microsoft Message Queuing input queue format, delivery, transactions, authentication and receive timeout."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [MSMQ input, Message Queuing, direct format, transaction]
---

Use MSMQ input to receive messages from a Windows message queue. Velox uses the message label for the local filename and saves the body as text. Use a labelled Test message to verify both.

| Setting | Default | Effect |
| --- | --- | --- |
| Visibility | Private | Private or public queue format. |
| Queue name | Empty | Queue identity. Validate machine/queue scope and service-account rights. |
| Delivery type | Express | MSMQ delivery mode; choose durable behaviour according to the queue design. |
| Use transaction | Cleared | Uses MSMQ transactional operations. Queue type and operation must be compatible. |
| Use direct format name | Cleared | Uses direct format rather than ordinary queue name resolution. |
| Direct format type | OS | Direct-format variant. |
| Authenticate | Cleared | MSMQ authentication flag; also configure Windows/queue permissions. |
| Read timeout | `1` second | How long the receive call waits for a message. A value of zero checks the queue immediately. |
| After receiving | Nothing | Current enum exposes only no additional post-receive action. |

A successful receive uses the message label to form the local filename and saves the body as text. Find the download event and saved file, then trace the Flow that processes it. The transaction option requests MSMQ’s ambient transaction mode on receive. Check queue and transaction configuration separately before relying on rollback or redelivery.
