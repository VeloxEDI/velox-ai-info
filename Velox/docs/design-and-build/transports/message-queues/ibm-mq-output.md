---
title: "Configure IBM MQ output"
description: "Configure IBM MQ connection manager, channel and outbound queue and verify message delivery boundaries."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [IBM MQ output, connection manager, channel, outbound queue]
---

Use IBM MQ output to send the current file as a text message. Choose this Transport when the receiving application expects text. Supply the queue manager, queue name and channel agreed with the receiver.

1. Enter the queue manager, queue name and channel supplied by your MQ administrator.
2. Select this Transport in an outbound Flow step. Use a short text file with a reference the receiver can recognise.
3. Look for that reference on the Test queue before running the Flow with live files.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time.

| Setting | Default | Required decision |
| --- | --- | --- |
| Connection manager | Empty | Reviewed queue-manager/client connection. |
| Queue name | Empty | Supplies both the client connection-name field and the destination object opened for output. Confirm both with the MQ administrator. |
| Channel name | Empty | Names the client channel used to connect to the queue manager. Give the service account permission to put messages on this queue. |
| **Server Host** | Empty | Names the server in Transport messages. For the actual client connection, Velox uses **Queue Name** as the connection name together with **Channel Name**. Confirm both values with the MQ administrator. |

Put one sample on the Test queue. Check its text and message identifier with the consumer. If the send times out, look for the message before retrying.
