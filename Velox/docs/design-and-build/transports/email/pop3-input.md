---
title: "Configure POP3 input"
description: "Configure POP3 mailbox collection, SASL, TLS and delete-or-leave post-receive behaviour."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [POP3 input, POP, SASL, after receiving]
---

Use POP3 input to collect named attachments from a mailbox. Test with a dedicated mailbox. A new POP3 Transport requests deletion of a message after it saves a matching attachment.

1. Enter the POP3 server, port and login for the Test mailbox.
2. Check the filename pattern on the File Connection used by the Flow. Send a message with a matching attachment to the mailbox.
3. Run one inbound check. Look in the download folder, then check which messages remain in the mailbox.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Effect |
| --- | --- | --- |
| Host / port | Empty / `110` | POP3 endpoint. Configure the approved TLS/port combination rather than assuming port 110 is appropriate. |
| Use SASL | Cleared | Enables SASL authentication. |
| **Authentication Type** | None | Choose the method required by the mail server. The method controls which credential fields appear. |
| **User Name / Password** | Basic login | Enter the mailbox account and password. Select **Use SASL AUTH method** when the server requires SASL for this login. |
| **Client Key / Client Secret / Client Id / Tenant** | OAuth | Enter the values supplied for the provider and mailbox. Keep the secret in its credential field. |
| **SSL Settings** | Per mailbox | Set the TLS mode, certificate trust and client key for this server. See [TLS fields](../authentication-tls-proxy-timeout-and-retry.md#ssl-settings). |

Test with one matching attachment and one message that should remain. Check the downloaded filename and log event, then check mailbox state after disconnect. If the message is still in the mailbox, check for an existing local copy before polling again. Verify downstream processing separately before replaying a message. [Operate Transports](../operate-transports.md)

**Clear Mail** asks for confirmation, then requests deletion of every message in the selected mailbox. Use a dedicated Test mailbox if you need to try this command. It ignores the attachment filename pattern.
