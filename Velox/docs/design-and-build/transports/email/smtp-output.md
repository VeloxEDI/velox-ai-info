---
title: "Configure SMTP output"
description: "Configure SMTP recipients, subject, text/HTML body, attachments, read receipts, authentication and TLS."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [SMTP output, email recipients, HTML body, attachment, read receipt]
---

Use SMTP output to send a message and optional attachments through a mail server. Start with a Test recipient and inspect the message they receive.

| Setting | Default | Effect |
| --- | --- | --- |
| Sending route | General Setup | [Email and SMTP settings](../../../administer-velox/general-setup/email-and-smtp.md) select direct relay or the configured SMTP host, port and authentication. Check the active environment’s recipient override as well. |
| To / CC / BCC | Empty | Tag-processed recipients. Validate resolved addresses and prevent untrusted recipient injection. |
| Subject | Empty | With no configured subject, Velox uses the current file’s name without its directory. A supplied subject is tag-processed. |
| Text / HTML body | Empty | Message bodies. Escape/validate data inserted into HTML. |
| Load attachment into text body | Cleared | When selected, reads the current file into the message body and omits it as a separate attachment. |
| Load attachment into HTML body | Cleared | With attachment-as-body enabled, treats the file as HTML instead of plain text. Check how the test mailbox renders the content. |
| Read receipt | Cleared | Requests a receipt; it is not proof that the recipient read or processed the business message. |

Test exact resolved recipients, empty/large/multiple/binary attachments, non-ASCII subject/body, SMTP acceptance/rejection, ambiguous timeout and duplicate sends. SMTP acceptance is not recipient inbox or business-processing confirmation. Before retrying, correlate Transport log, message identity and mail-system evidence. Protect trace logs because SMTP/auth/message content can be sensitive.
