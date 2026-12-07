---
title: "Configure IMAP input"
description: "Configure IMAP mailbox collection, filters, SASL, TLS and post-receive mark/move/delete behaviour."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [IMAP input, mailbox, SASL, move after receiving]
---

Use IMAP input to collect matching messages from a selected mailbox folder. Decide what should happen to each handled message before enabling the first poll.

| Setting | Default | Effect |
| --- | --- | --- |
| Host / port | Empty / `143` | Set the server and the port that matches its TLS mode. An existing Transport retains its saved value. |
| Mailbox | Empty | Mailbox/folder to poll. |
| After receiving | Delete | Mark read, move, delete or do nothing after download. Select only with a duplicate/recovery design. |
| Move-to mailbox | Empty | Required when post-receive action is move. |
| Use SASL | Cleared | Enables the SASL authentication path. |
| From / To filter | Empty / empty | Each field accepts semicolon-separated text. Within each field, any case-insensitive substring match qualifies. When both fields are set, the sender must match and at least one To recipient must match. |

## Verify what happens to one message

Use a dedicated Test mailbox and a message with one named attachment that matches the File Connection pattern. Confirm the download event and saved file, then inspect the message in the mailbox. With **Mark read**, already-seen messages are skipped. With **Move**, Velox copies handled messages to the destination before marking the originals deleted and expunging them. If the copy succeeds but deletion fails, inspect both folders before polling again.

A matching sender and recipient only admit a message to attachment or custom-script processing. A script can set `Handled` to take responsibility for the message without saving an attachment. The selected **After receiving** action still applies to that handled message. An address filter by itself does not authenticate a sender. [Shared security and connection settings](../authentication-tls-proxy-timeout-and-retry.md)
