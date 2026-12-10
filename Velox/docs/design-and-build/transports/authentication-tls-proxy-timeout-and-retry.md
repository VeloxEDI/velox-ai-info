---
title: "Transport authentication, TLS, proxy, timeout and retry"
description: "Configure shared Transport endpoint, authentication, OAuth, certificate, TLS, timeout, proxy, logging and retry controls."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [Transport authentication, TLS, OAuth, proxy, timeout, retry]
---

Open the Transport for the protocol you use. Choose the authentication method first. Designer shows the fields for that method. For email output, configure the server and login in [General Setup](../../administer-velox/general-setup/email-and-smtp.md).

## Technical reference

<span id="endpoint-and-authentication"></span>

### Host and login

| Property | When to use it and what it changes |
| --- | --- |
| Host / URL | Enter the server or HTTP endpoint. If you use tags, check the address they produce in this environment. |
| Port | Enter the port the receiver listens on. Match it to the protocol and TLS mode. |
| Authentication Type / User Name / Password | Select the login method accepted by the server. For a password login, enter the account and password for this connection. |
| Bearer Token | For HTTP bearer authentication, enter the access token to send with the request. |
| Client Id / Client Secret | Identify the registered application and supply its credential when the provider requires one. |
| Tenant | Selects the provider account or organisation that issues the token. |
| Scope | Requests the permissions or resource the token must cover. |
| Auth URL / Token URL | For custom OAuth, identify the provider’s authorisation and token endpoints. |
| Certificate / Private Key | Select the key required by the authentication method. Make it available to the service account on the host that runs the Transport. |
| Send authentication on first attempt | For HTTP, select this to send credentials with the first request. Clear it to wait for the server’s challenge. |

<span id="tls-and-keys"></span>

### SSL Settings

| Property | Effect |
| --- | --- |
| Protocol | Selects the minimum TLS version. **Auto** uses TLS 1.2 as the minimum. Select TLS 1.3 if the receiver requires it. FTP starts with **No SSL**. |
| TLS Type | Match the server’s connection mode. With implicit TLS, encryption starts at connection. With explicit TLS, the client requests encryption after connecting. |
| Root Certificate | Supplies the certificate used to establish trust in the server’s certificate chain. |
| Certificate File | Supplies the client certificate when the server requires the client to identify itself. |
| Key File / Key Password | Select the private key for the client certificate. Enter its password if the key is protected. |
| Verify peer | Checks the peer certificate. A failed check stops the TLS connection. |
| Fail if no peer certificate | Requires the peer to present a certificate where this option applies. |
| Verify once | Requests a single peer certificate check within the TLS session. |
| Certificate Depth | Limits the depth of certificate-chain verification. The initial value is 5. |

<span id="timeouts-proxy-retry-and-logs"></span>

### Timeouts and retries

HTTP **Connect Timeout** sets how long to wait for a connection. **Read Timeout** sets how long to wait for data. Both use seconds. Use the protocol’s own guide for FTP, SFTP and queue waits.

A timeout can occur after the receiver accepts a file or message. Check the receiver and [Transport log](../../operate-and-troubleshoot/transport-logs.md) before retrying. A Transport retry sends the queued item again. Running the Flow again can queue an additional item.

For a proxy, check [network and proxy settings](../../administer-velox/general-setup/network-and-proxy.md) from the service host. Enable communication logging only for the investigation. Logs can contain credentials, headers and message bodies.
