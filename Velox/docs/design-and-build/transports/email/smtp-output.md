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

1. Check the sending account and recipient override in [General Setup](../../../administer-velox/general-setup/email-and-smtp.md).
2. Enter a Test address in **To**. Set the subject and message text so the receiver can identify this delivery.
3. Leave **Send attachment as body of email** clear to deliver the file as an attachment. Select it to use the file contents as the message.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time.

| Setting | Default | Effect |
| --- | --- | --- |
| Sending route | General Setup | [Email and SMTP settings](../../../administer-velox/general-setup/email-and-smtp.md) select direct relay or the configured SMTP host, port and authentication. Check the active environment’s recipient override as well. |
| To / CC / BCC | Empty | Sets the recipients. Velox expands tags before sending. Check the resulting addresses when they come from Flow data. |
| Subject | Empty | With no configured subject, Velox uses the current file’s name without its directory. A supplied subject is tag-processed. |
| **Body Text / Body HTML** | Empty | Sets the plain-text or HTML message. When inserting text into HTML, encode characters such as angle brackets so they display as text. |
| Send attachment as body of email | Cleared | When selected, reads the current file into the message body and omits it as a separate attachment. |
| Attach as HTML Body | Cleared | With attachment-as-body enabled, treats the file as HTML instead of plain text. Check how the test mailbox renders the content. |
| Request Read Receipt | Cleared | Asks the recipient’s mail program to return a read receipt. The recipient can decline. |

After the Test run, open the delivered message. Check the recipients, subject, body and attachment. If delivery is uncertain, compare the Transport log with the mail server before sending it again.
