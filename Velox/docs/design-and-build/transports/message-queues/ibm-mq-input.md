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

| Setting | Default | Effect |
| --- | --- | --- |
| Connection manager | Empty | IBM MQ manager/connection identity used by the client. |
| Queue name | Empty | Used for both the IBM MQ client connection-name field and the queue opened for input. Confirm that this mapping fits the deployed client configuration. |
| Channel name | Empty | Client/server channel. |
| Receive buffer length | `32768` | Buffer used for received message data. Set only after maximum-message tests; truncation/rejection behaviour must be verified. |
| After receiving | Nothing | Current enum exposes only no extra post-receive action. |
| Host and connection policy | Deployment-specific | The shared Host appears in diagnostics. The client connection descriptor takes its connection name from Queue Name. Confirm the queue manager and channel actually reached. |

Velox reads messages using a five-second wait and asks IBM MQ to convert message data to the queue manager’s character set. A successful read writes the message as a local text file and records a download event. An empty queue after the wait is a normal end to this check. During a Test run, compare a synthetic non-ASCII message with the saved file. Check downstream Flow success separately from the queue read.
