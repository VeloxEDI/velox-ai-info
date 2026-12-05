---
title: "Email and SMTP settings"
description: "Configure Velox notification sender, recipients, SMTP authentication and TLS defaults."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [SMTP, email notifications, OAuth, TLS, General Setup]
---

Email settings provide shared notification and SMTP behaviour. Transport-specific recipients/body fields are configured on an SMTP outbound Transport; the connection and security context comes from this shared setup.

## Message and connection fields

| UI purpose / property | Type/default | Effect |
| --- | --- | --- |
| From address / `FromEmail` | string / empty | Default sender; format is not validated in `TvxSetup` itself |
| Display name / `FromDisplayName` | string / empty | Friendly sender name |
| Administrator email / `AdminEmail` | address/list string / empty | Administrator notification target |
| Notification email / `NotifyEmail` | address/list string / empty | General notification target |
| Override email / `OverrideEmail` | address/list string / empty | Before sending, Velox clears To, CC and BCC and sends to the override list as To. Check this field when a Test recipient differs from the address in a Flow or Transport. |
| Default body / `EmailBody` | text list / empty | Shared default body text |
| SMTP active / `SMTPActive` | Boolean / `true` | Clearing **Active** prevents the shared mail sender from sending. |
| SMTP relay / `SMTPRelay` | Boolean / `true` | Selected uses direct relay with DNS lookup. Clear it to send through the configured SMTP server, port and authentication. |
| SMTP server / `SMTPServer` | host / empty | Server address |
| SMTP port / `SMTPPort` | integer / `587` | Connection port; use the endpoint-approved value |
| Authentication / `SMTPAuthType` | authentication enum / none | Selects no/basic/Windows/OAuth-capable path as offered by the reviewed UI/version |
| OAuth client / tenant | string / empty | `SMTPOAuthClientId`, `SMTPOAuthTenant` |
| User/password | string / empty | `SMTPUserID`; password is encrypted on persistence and decrypted for runtime use |

## Shared TLS fields

| Property | Default | Effect |
| --- | --- | --- |
| Root/client certificate and key files | empty | Certificate paths used by SSL configuration; service account needs file access |
| Client key password | empty/encrypted | Secret for the client key |
| SSL client type | Auto | Auto sets a TLS 1.2 minimum for the email client. Select TLS 1.3 when the mail server requires that minimum. |
| TLS type | Implicit TLS | Negotiation mode; match the server's actual expectation |
| Certificate depth | `5` | Verification depth used by the mail client when peer verification is enabled. |
| Verify peer / fail without peer / verify once | `true` / `true` / `true` | Certificate verification behaviour; weakening it requires an approved security decision |

## Test and recovery

In Test, send a message with a distinctive subject to an approved mailbox. Check the actual To and CC against the override setting. If the sender reports an empty SMTP host, verify **SMTP Relay** and the server field. If delivery is uncertain, correlate the send time with the mail system before repeating it.
