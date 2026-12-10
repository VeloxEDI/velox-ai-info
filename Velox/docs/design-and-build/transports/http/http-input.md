---
title: "Configure HTTP input"
description: "Configure HTTP download method, URL, headers, redirects, protocol, TLS and post-receive behaviour."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [HTTP input, GET, headers, redirect, TLS]
---

Use HTTP input to request content from an endpoint and save the returned data for a Flow. Confirm the URL, request method and expected response before running a poll.

1. Enter the endpoint URL and choose the receive method specified by the endpoint owner.
2. Select the authentication method and add any required headers. For HTTPS, set up trust for the endpoint certificate.
3. Run one Test request and open the saved response. Check that the Flow’s File Definition can read it.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Effect/quirk |
| --- | --- | --- |
| Host/URL | Empty | Tag-processed endpoint. Constrain dynamic host/path values to approved destinations. |
| Receive method | GET | HTTP method used for retrieval. Test the exact server contract. |
| Headers | Empty | Custom names/values, tag-processed at runtime. Never log or document live authorisation tokens. |
| Protocol version | HTTP/1.1 | Choose HTTP/1.0 or HTTP/1.1 to match the endpoint. |
| Handle redirects | Selected | Controls supported redirect handling. Validate final host, method/body behaviour and credential forwarding. |
| Follow location | Selected | Designer saves this choice. **Handle redirects** controls whether Velox follows the redirect. |
| Connect / read timeout | `15` / `0` | Both fields use seconds. Set a limit suitable for the endpoint. |
| **Authentication Type** | None | Choose Basic or Windows for username and password, Bearer for a token, or an OAuth provider for application credentials. See [authentication fields](../authentication-tls-proxy-timeout-and-retry.md#host-and-login). |
| **Send authentication on first attempt** | Selected on a new HTTP Transport | Send credentials with the first request. Clear this to wait for the server to challenge the request. |
| **Custom Response Script** | Optional | Edit the script that handles the response. **Script active** shows when a response script is configured. |
| **SSL Settings** | For HTTPS | Set the protocol and certificates for the endpoint. See [TLS fields](../authentication-tls-proxy-timeout-and-retry.md#ssl-settings). |

Configure authentication and certificate trust using the [shared Transport settings](../authentication-tls-proxy-timeout-and-retry.md). Test a successful download and a remote error response. For a TLS failure, check the certificate chain and host name from the service account. If a request times out, correlate the Transport Log with the receiver before retrying.
