---
title: "Configure IBM MQ input"
description: "Configure IBM MQ connection manager, channel, queue and receive buffer for inbound messages."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [IBM MQ input, connection manager, channel, receive buffer]
---

Use IBM MQ input to receive messages from the selected queue. Use a Test queue with a known message, then compare the downloaded data with what the sender placed on the queue.

1. Enter the queue manager and queue name supplied by your MQ administrator. Give the service account permission to receive messages.
2. Check **Buffer Size** against the largest message the sender expects to send. Put one text message on a Test queue.
3. Run an inbound check. Open the downloaded file and compare it with the message text.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting.

| Setting | Default | Effect |
| --- | --- | --- |
| Connection manager | Empty | IBM MQ manager/connection identity used by the client. |
| Queue name | Empty | Used for both the IBM MQ client connection-name field and the queue opened for input. Confirm that this mapping fits the deployed client configuration. |
| **Buffer Size** | `32768` | Sets the size Velox requests when reading a message. The requested capacity in bytes is one less than this value. Check the saved file against the original message before enabling live collection. |

If the queue is empty, Velox ends the check after a wait of up to five seconds. It requests text in the queue manager’s character set. Check the saved text if the sender uses a different character set.
