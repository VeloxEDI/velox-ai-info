---
title: "Configure HTTP input"
description: "Configure HTTP download method, URL, headers, redirects, protocol, TLS and post-receive behaviour."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [HTTP input, GET, headers, redirect, TLS]
---

HTTP input retrieves content into the Transport/file runtime context.

| Setting | Default | Effect/quirk |
| --- | --- | --- |
| Host/URL | Empty | Tag-processed endpoint. Constrain dynamic host/path values to approved destinations. |
| Receive method | GET | HTTP method used for retrieval. Test the exact server contract. |
| Headers | Empty | Custom names/values, tag-processed at runtime. Never log or document live authorisation tokens. |
| Protocol version | HTTP/1.1 | HTTP/1.0 or HTTP/1.1 in the current component. |
| Handle redirects | Selected | Controls supported redirect handling. Validate final host, method/body behaviour and credential forwarding. |
| Follow location | Selected | Test the final URL when the server redirects the download. Changing this setting alone will not enable redirect handling. |
| After receiving | Nothing | The current enum exposes only no post-receive action. |
| Connect / read timeout | `15` / `0` | Connect seconds are converted to milliseconds in the HTTP wrapper; verify read-timeout zero semantics. |

Configure authentication and certificate trust using the [shared Transport settings](../authentication-tls-proxy-timeout-and-retry.md). Test a successful download and a remote error response. For a TLS failure, check the certificate chain and host name from the service account. If a request times out, correlate the Transport Log with the receiver before retrying.
