---
title: "Configure HTTP output"
description: "Configure HTTP upload method, headers, redirects, body/form encoding, multipart field name, TLS and retry."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [HTTP output, POST, multipart, ContentFieldName, headers]
---

Use HTTP output to send a request to a partner endpoint. Confirm the method, destination and response the partner uses to acknowledge receipt.

1. Enter the endpoint URL and choose the send method the receiver accepts.
2. For a form upload, set the encoding and content field name required by the endpoint. Add the required headers and authentication.
3. Send one Test file. Match the HTTP response to the receiver’s record before sending another file.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Effect/quirk |
| --- | --- | --- |
| Host/URL | Empty | Tag-processed destination. Prevent untrusted data from choosing the host. |
| Send method | POST | HTTP method used to upload/send. |
| Form encoding | None | Body/form encoding mode. Match content type and receiver contract. |
| Content field name | `file` | Multipart file field; runtime falls back to `file` if blank. |
| Headers | Empty | Tag-processed custom headers. Avoid secrets in traces and ordinary configuration where dedicated auth exists. |
| Protocol version | HTTP/1.1 | HTTP/1.0 or HTTP/1.1. |
| **Handle redirects** | Selected | Follow a redirect to its new address. Check the final host when sending credentials. |
| **Follow "Location" response** | Selected | Saved with the Transport. **Handle redirects** controls the request. |
| Connect / read timeout | `15` / `0` | Network waits; a timeout does not prove the server rejected the request. |
| **Authentication Type** | None | Choose Basic or Windows for username and password, Bearer for a token, or an OAuth provider for application credentials. See [authentication fields](../authentication-tls-proxy-timeout-and-retry.md#host-and-login). |
| **Send authentication on first attempt** | Selected on a new HTTP Transport | Send credentials with the first request. Clear this to wait for the server to challenge the request. |
| **Custom Response Script** | Optional | Edit the script that handles the response. **Script active** shows when a response script is configured. |
| **SSL Settings** | For HTTPS | Set the protocol and certificates for the endpoint. See [TLS fields](../authentication-tls-proxy-timeout-and-retry.md#ssl-settings). |

For the configured Transport, test the selected method and form encoding against the receiver using a synthetic file. Check the field name, content type, HTTP status and receiver response. A timeout can occur after acceptance. Reconcile the receiver’s record before retrying. See [Transport operations](../operate-transports.md).

If a script constructs the request itself, use the scripting client’s [multipart form example](https://docs.veloxedi.com/code-library/Classes/HTTP/TvxHTTP#send-multipart-form-data). Its prepared form stays on the client between calls.
