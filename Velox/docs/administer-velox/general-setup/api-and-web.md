---
title: "API and web settings"
description: "Configure shared Velox API URL, listener port and web/OpenAPI export values with their verified security limits."
sidebar_position: 60
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox API Service, API port, web path, TLS]
---

Set the address and port clients use to reach the API. Check the selected environment before changing a listener or replacing a certificate.

## Technical reference

| UI purpose / property | Type/default | Verified use and limitation |
| --- | --- | --- |
| **API → Domain Name** | host / `localhost` | Sets the host in the API address shown to clients. |
| **API → Port** | integer / `8359` | Sets the port where the API service listens. A value of zero uses 8359. |
| **API → Enable SSL Encryption (HTTPS)** | Boolean / `true` | Uses HTTPS on the API port. Select the certificate and matching private key before restarting the service. |
| **API → Certificate File** | path / empty | Selects the server certificate for the API hostname. The service account must be able to read the file. |
| **API URL** | derived read-only | Shows the API address formed from these settings. With the defaults the address is `https://localhost:8359`. |
| **Web → Domain Name** | host / local FQDN | Sets the hostname in the web address. |
| **Web → Port** | integer / `443` | Sets the port in the web address. |
| **Web → Install Path** | folder / test `c:\inetpub\Velox_Test\`, production `c:\inetpub\Velox\` | Sets the base folder for OpenAPI export. The exported files go under `wwwroot\openapi\`. |
| **Web URL** | derived read-only HTTPS URL | Shows the web address formed from the domain and port. |
| Private key file | File path | Select the private key that matches the API certificate. The service account must be able to read it. |
| Key password | Password | Unlocks the private key when the API service starts HTTPS. |
| Gateway token | Set or remove | Set the matching token on the gateway and API service so the service can recognise requests from the gateway. Restart the affected service after changing the token. |
| API bearer tokens / Add / Remove | List | Adds a credential for direct API callers. Keep the original token for the client, because the list displays its fingerprint. Remove a selected token to withdraw that credential. Save the changes, then restart the API service. |

### Generate a self-signed server certificate

Enter the API **Domain Name** before opening the certificate generator. Use a name clients actually call. The generator creates a certificate, private key and PFX file. It fills in the certificate and key paths in General Setup. Save the settings and check the HTTPS connection from a client that trusts the certificate.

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

In **General Setup → API**, configure bearer tokens for direct access to protected Flows. Leave **Allow anonymous** cleared on each protected Flow. A direct token runs the Flow with user number zero. For a gateway deployment, set a distinct **Gateway token** here and configure the same credential on the gateway. The gateway authenticates the caller and supplies their positive user number.

Save and restart the API service for the selected environment. Verify that a harmless protected Flow accepts the intended caller and refuses a request without credentials with HTTP 401. A gateway may reject a request before it reaches the service.

:::tip Verify HTTPS
Connect using the hostname clients will use and check that the certificate is trusted. Then confirm that an authorised caller can run a harmless test Flow and an unauthorised caller is refused at the approved access boundary.
:::

Restart Velox API Service after listener or endpoint changes. Test the intended REST Flow through the deployed gateway and verify request/response plus Flow logs. See [API deployment](../../design-and-build/apis-and-openapi/api-deployment.md).
