---
title: "API and web settings"
description: "Configure API listeners and access tokens in Manager and web platform settings in Designer."
sidebar_position: 60
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox API Service, API port, web path, TLS]
---

In Velox Manager, open **Installed Instances**, edit the instance and select **API Service**. Check the environment before changing a listener or a credential. Web platform settings remain in Designer under **General Setup → Web**.

## Technical reference

On **Connection**, enter the API host name clients use and the **Bind IP** of the local interface that accepts requests. Both API and MCP start on `127.0.0.1`, which accepts local connections only. Enter a specific network adapter address if remote clients need access. Clearing **Bind IP** selects **All interfaces** for that listener.

Choose the **Production** or **Test** tab in **API Service**. Each has its own API host, bind IP, port, TLS certificate, direct tokens and gateway token. Check both **Connection** and **TLS certificate** for each environment. Use distinct ports. Quick Install selects consecutive ports, with Test immediately after Production.

In Designer, use these web settings for the web platform and exported files.

| Web setting | Type/default | Purpose |
| --- | --- | --- |
| **Web → Domain Name** | host / local FQDN | Sets the hostname in the web address. |
| **Web → Port** | integer / `443` | Sets the port in the web address. |
| **Web → Install Path** | folder / test `c:\inetpub\Velox_Test\`, production `c:\inetpub\Velox\` | Sets the base folder for OpenAPI export. The exported files go under `wwwroot\openapi\`. |
| **Web URL** | derived read-only HTTPS URL | Shows the web address formed from the domain and port. |

### Generate a self-signed server certificate

In **API Service**, select **Production** or **Test**, open **TLS certificate** and enable TLS. If the certificate or private key is missing, choose **Continue** or **Save setup** and approve generation. Check the displayed files and select the same button again to proceed. You can also generate one manually or supply a certificate, matching private key and key password. Check that the service account can read the files and clients trust the certificate. Use **View Certificate Details** to inspect the current certificate for the selected environment. In the Windows viewer, open **Details → Subject Alternative Name** and check the addresses clients call.

Manager includes the configured host, the Windows computer name if different and the bind address. A blank **Bind IP** includes all current IPv4 and IPv6 addresses on active adapters, including loopback. [Installation settings](../../install-and-upgrade/install/install-velox.md) describe where Manager saves the public and private files.

| Property | Effect |
| --- | --- |
| **Server DNS name / IP** | Identifies the main address clients use to reach the server. |
| **Additional names / IPs** | Adds other DNS names or IP addresses the certificate should cover. Enter one per line. |
| **Organisation name** | Sets the organisation shown in the certificate subject. |
| **Certificate name** | Names the generated files. Check their paths in the result dialog. |
| **Validity (days)** | Sets the certificate lifetime from 1 to 3650 days. Plan replacement before it expires. |
| **Unlimited (expires 31 Dec 9999)** | Replaces the day count with the expiry date shown in the label. |
| **RSA key size (bits)** | Sets the key size. Choose 2048, 3072 or 4096 bits to match the systems that will use the certificate. |
| **Private key password** | Protects the generated private key. Use the same password in the API settings so the service can open it. |

## Authorise callers

In **API Service → Connection**, select **+**, enter a **Token name** and choose **Copy** before closing the dialog. Production and Test each require at least one direct token. Manager prompts for each missing token separately. Check the environment in the dialog title, create the token, then review the selected row before continuing. Quick Install generates them automatically. To obtain a secret afterwards, add a named token for the client or rotate a token. The list shows the token name, a masked value with a short SHA-256 fingerprint and the API access permission. Select a token and choose **−** to remove it. Leave **Allow anonymous** cleared on protected Flows. A direct token runs the Flow with user number zero.

If a trusted gateway signs users in, configure a separate **Gateway token** here and set the same secret on that gateway. It lets the gateway pass the authenticated user’s positive number in `X-UserNum`. Keep this secret on the gateway. Giving it to an individual client would allow that client to supply a user’s identity.

Save and restart the API service for the selected environment. Verify that a harmless protected Flow accepts the intended caller and refuses a request without credentials with HTTP 401. A gateway may reject a request before it reaches the service.

### Connect velox-web2

In the deployed **Velox.ApiService** server configuration, set `VeloxApi:BaseUrl` to the trusted HTTPS origin for the intended environment, including its port. For example, use `https://api.example.com:8940`. Set `VeloxApi:AccessToken` to the copied token without the Bearer prefix. Leave `GatewayToken` blank. Keep the secret outside the browser and source control. The web server must trust the certificate.

For delegated identity, configure only `VeloxApi:GatewayToken` alongside the URL and leave `AccessToken` blank. Restart web2 and verify a protected Test request. The API address and credentials are independent of General Setup.

:::tip Verify HTTPS
Connect using the hostname clients will use and check that the certificate is trusted. Then confirm that an authorised caller can run a harmless test Flow and an unauthorised caller is refused at the approved access boundary.
:::

Restart Velox API Service after listener or endpoint changes. Test the intended REST Flow through the deployed gateway and verify request/response plus Flow logs. See [API deployment](../../design-and-build/apis-and-openapi/api-deployment.md).
