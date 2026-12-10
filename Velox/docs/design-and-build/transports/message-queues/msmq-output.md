---
title: "Configure MSMQ output"
description: "Configure Microsoft Message Queuing output queue format, delivery, transaction and authentication settings."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [MSMQ output, Message Queuing, delivery type, transactional queue]
---

Velox reads the current file as text, uses its filename as the MSMQ message label and sends it to the selected queue. A consumer can use that label to correlate the received message with the Transport log.

1. Enter the queue host and queue name. Choose the delivery type required by the receiver.
2. Select **Use transaction** if the destination queue requires a transactional send. Give the service account permission to send to the queue.
3. Choose the Transport in the outbound Flow step. Use a Test file whose name the receiver can recognise.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time.

| Setting | Default | Required decision |
| --- | --- | --- |
| **Queue Visibility / Queue Name** | Private / empty | Select and verify the exact destination queue. |
| **Delivery Method** | Express | Express gives priority to speed. Choose Recoverable when MSMQ must store the message on disk for recovery. |
| Use transaction | Cleared | When selected the send uses an MSMQ single-message transaction. Confirm that the destination queue supports it. The later consumer has its own processing outcome. |
| Authenticate | Cleared | Requires compatible MSMQ/Windows security configuration. |
| **Host** | Computer name | Select the computer that hosts the queue. Use the queue name and visibility to identify the queue on that computer. |
| **Use Direct Format Name** | Cleared | Shows the direct format type selector. Velox supplies a direct private-queue address when it opens the queue, including when this box is clear. |
| **Direct Format Type** | OS | Select OS, TCP or IPX for the direct queue address. Check the result with the account that runs the service. |

Send a file with a recognisable name. Check for that label on the Test queue and confirm that the receiver read its text. If the send times out, look for the label before sending the file again.
