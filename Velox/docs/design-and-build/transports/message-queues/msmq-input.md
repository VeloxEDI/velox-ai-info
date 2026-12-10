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

1. Enter the host and queue name. Select the visibility and address type for that queue.
2. Check that the service account can receive messages. Use a transactional queue if the receive operation requires a transaction.
3. Put a message with a filename as its label on a Test queue. Run a check and open the saved file.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting.

| Setting | Default | Effect |
| --- | --- | --- |
| **Queue Visibility** | Private | Private or public queue format. |
| Queue name | Empty | Queue identity. Validate machine/queue scope and service-account rights. |
| **Delivery Method** | Express | The sender sets how MSMQ delivers a message. Changing this input setting does not change messages already in the queue. |
| Use transaction | Cleared | Uses MSMQ transactional operations. Queue type and operation must be compatible. |
| Authenticate | Cleared | MSMQ authentication flag; also configure Windows/queue permissions. |
| Read timeout | `1` second | How long the receive call waits for a message. A value of zero checks the queue immediately. |
| **Host** | Computer name | Select the computer that hosts the queue. Use the queue name and visibility to identify the queue on that computer. |
| **Use Direct Format Name** | Cleared | Shows the direct format type selector. Velox supplies a direct private-queue address when it opens the queue, including when this box is clear. |
| **Direct Format Type** | OS | Select OS, TCP or IPX for the direct queue address. Check the result with the account that runs the service. |

A successful receive uses the message label to form the local filename and saves the body as text. Find the download event and saved file, then trace the Flow that processes it. The transaction option requests MSMQ’s ambient transaction mode on receive. Check queue and transaction configuration separately before relying on rollback or redelivery.
