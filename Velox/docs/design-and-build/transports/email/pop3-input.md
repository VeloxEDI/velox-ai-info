---
title: "Configure POP3 input"
description: "Configure POP3 mailbox collection, SASL, TLS and delete-or-leave post-receive behaviour."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [POP3 input, POP, SASL, after receiving]
---

Use POP3 input to collect named attachments from a mailbox. Test the attachment mask and decide whether the server should retain a message after Velox saves a matching attachment.

| Setting | Default | Effect |
| --- | --- | --- |
| Host / port | Empty / `110` | POP3 endpoint. Configure the approved TLS/port combination rather than assuming port 110 is appropriate. |
| Use SASL | Cleared | Enables SASL authentication. |
| After receiving | Delete | Requests deletion after Velox successfully saves a matching named attachment from that message. A message with no match stays available. |
| Shared authentication/TLS/timeouts | Base defaults | See the shared Transport reference and prove actual peer verification/negotiation. |

Test with one matching attachment and one message that should remain. Check the downloaded filename and log event, then check mailbox state after disconnect. With deletion disabled, a later poll can collect the same attachment again. Verify downstream processing separately before replaying a message. [Operate Transports](../operate-transports.md)
