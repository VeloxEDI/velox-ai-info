---
title: "Email"
description: "Functions for validating email-like text and sending HTML messages through Velox's configured email service."
sidebar_position: 10
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - email
  - recipients
  - attachments
---

Use the email functions to check an address’s text format or send an HTML message from a Velox script. The three send functions use General Setup for the selected environment and return a Boolean.

## Common tasks

- Use [`IsEmailValid`](Email/IsEmailValid.md) for the exact anchored regular-expression check implemented by Velox.
- Use [`SendEmailTo`](Email/SendEmailTo.md) when the configured default sender is appropriate.
- Use [`SendEmail`](Email/SendEmail.md) when the script must supply sender details, or [`SendEmailCC`](Email/SendEmailCC.md) when CC and BCC inputs are also required.

## Important behaviour

Validation and delivery are different operations. `IsEmailValid` recognises only the text shape encoded in Velox's current pattern. It does not prove that a domain exists, an address is owned, a mailbox accepts messages or a later delivery will succeed.

The sending entries construct an HTML message and cross an external-system boundary. Their behavior depends on Velox email configuration, network reachability, service credentials, sender policy, recipient acceptance and attachment-file access under the executing service identity. Read the selected entry for its exact sender defaults, recipient parsing, attachment rules and exception/result contract.

Function arguments are evaluated before the send procedure runs. Building an address or attachment path can therefore fail even when surrounding script logic later appears to make the value unnecessary.

## Safety and operational guidance

- Treat recipients, subject, body and attachment names as potentially sensitive output. Do not place credentials, tokens or unrestricted source data in a message.
- Validate business authorization separately from address syntax. A syntactically acceptable destination is not necessarily an approved recipient.
- Use only known attachment paths. A script-supplied path can disclose a file readable by the Velox service account.
- Email is not transactional with database or mapping work. A later map failure does not recall a message already accepted by the external service.
- Avoid retry designs that can send duplicates. Use flow identity or another idempotency mechanism appropriate to the integration.

Before a test send, check the environment’s recipient override. A non-blank override replaces all To, CC and BCC recipients. An accepted send can still require confirmation from the mail system or recipient. [Email and SMTP settings](https://github.com/VeloxEDI/velox-ai-info/blob/main/Velox/docs/administer-velox/general-setup/email-and-smtp.md)

## Additional AI Info

Trace the message, its attachment inputs and the sending account. When the user asks about delivery, identify the receiver and obtain the delivery evidence for that specific message.
