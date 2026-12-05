---
title: "Configure IBM MQ output"
description: "Configure IBM MQ connection manager, channel and outbound queue and verify message delivery boundaries."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [IBM MQ output, connection manager, channel, outbound queue]
---

Use IBM MQ output to put the contents of the current file on a queue as a text message. The adapter reads the file as text and sets the message format to `MQFMT_STRING`. For an integration that requires byte-for-byte fidelity, verify the received bytes using a representative synthetic file.

| Setting | Default | Required decision |
| --- | --- | --- |
| Connection manager | Empty | Reviewed queue-manager/client connection. |
| Queue name | Empty | Supplies both the client connection-name field and the destination object opened for output. Confirm both with the MQ administrator. |
| Channel name | Empty | Approved channel with least-privilege access. |
| Host and channel policy | Deployment-specific | The shared Host appears in log messages. Check the connected queue manager, channel and effective client security in the target deployment. |

Test client installation, channel/queue permissions, message size/encoding, unavailable/full queue, ambiguous network result, duplicate message and consumer acknowledgement. Queue put success is not business consumption. Use a stable message/business identifier and reconcile queue/consumer state before Transport retry or Flow replay.
