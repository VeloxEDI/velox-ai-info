---
title: "API and web settings"
description: "Configure shared Velox API URL, listener port and web/OpenAPI export values with their verified security limits."
sidebar_position: 60
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox API Service, API port, web path, TLS]
---

Use these settings to configure the API listener and the addresses published for clients. Confirm which release and environment you are changing.

| UI purpose / property | Type/default | Verified use and limitation |
| --- | --- | --- |
| API domain / `VeloxAPIDomain` | host / `localhost` | Used to derive `VeloxAPIUrl` |
| API port / `VeloxAPIPort` | integer / `8359` | API Service listener port; service also falls back to `8359` when stored value is `0` |
| Enable API SSL / `VeloxAPIEnableSSL` | Boolean / `true` | Enables HTTPS on the configured API port in current builds. Configure the certificate and key before restarting. |
| API certificate / `VeloxAPICertificate` | path / empty | Server certificate for the API hostname. Configure its matching private key and the key password if required. The service account needs access to both files. |
| API URL / `VeloxAPIUrl` | derived read-only | `https://localhost:8359` with defaults |
| Web domain / `VeloxWebDomain` | host / local FQDN | Used to derive web URL |
| Web port / `VeloxWebPort` | integer / `443` | Derived web URL port |
| Web install path / `VeloxWebInstallPath` | folder / test `c:\inetpub\Velox_Test\`, production `c:\inetpub\Velox\` | Used by API/OpenAPI export to `wwwroot\openapi\`; not the current Aspire deployment contract |
| Web URL / `VeloxWebUrl` | derived read-only HTTPS URL | Display/persisted address |

## Authorise callers

In **General Setup → API**, configure bearer tokens for direct access to protected Flows. Leave **Allow anonymous** cleared on each protected Flow. A direct token runs the Flow with user number zero. For a gateway deployment, set a distinct **Gateway token** here and configure the same credential on the gateway. The gateway authenticates the caller and supplies their positive user number.

Save and restart the API service for the selected environment. Verify that a harmless protected Flow accepts the intended caller and refuses a request without credentials with HTTP 401. A gateway may reject a request before it reaches the service.

:::tip Verify HTTPS
Connect using the hostname clients will use and check that the certificate is trusted. Then confirm that an authorised caller can run a harmless test Flow and an unauthorised caller is refused at the approved access boundary.
:::

Restart Velox API Service after listener or endpoint changes. Test the intended REST Flow through the deployed gateway and verify request/response plus Flow logs. See [API deployment](../../design-and-build/apis-and-openapi/api-deployment.md).
