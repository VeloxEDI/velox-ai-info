---
title: "Deployment architecture and ports"
description: "Plan Velox processes, databases, network paths and listener ports before installation."
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [deployment architecture, ports, Velox Service, Velox API Service]
---

List the host, database, shared data folder and network ports for each instance. Windows can start the service even when Velox cannot open its configuration database.

## Components and dependencies

| Component | Role | Required dependencies | Network exposure |
| --- | --- | --- | --- |
| Velox Manager (packaged installations) | Selects the instance, applies packages and manages its services | Shared catalogue and access to the selected instance | Local management |
| Velox Designer (`Velox.exe`) | Interactive configuration, testing and administration | `Connections.json`, VxConfig access, runtime folders and type-specific drivers | Outbound database and integration endpoints; local service control |
| Velox Service | Schedules, file monitors, inbound Transports and outbound delivery | A valid `-c` connection key, General Setup, VxConfig/Log/Data access, folder rights and external endpoint access | Normally outbound; inbound exposure depends on configured protocols/endpoints |
| Velox API Service | Hosts REST-enabled Flows | A valid `-c` key, an API listener configured for the environment in Manager, REST Flow definitions and database/folder rights | HTTP or HTTPS on the configured API port |
| Velox MCP Service (when installed) | Connects supported clients to the selected instance | Instance settings, client authorisation and an available database environment | Every client listed in Manager uses the HTTP or HTTPS listener. Only manually configured clients may need stdio. |
| VxConfig | Stores module and Flow configuration | Supported SQL database and schema | SQL listener used by all participating Velox processes |
| VxLog | Log role in the instance configuration | Flow logs are stored in the active configuration database | SQL listener for SQL Server, local file access for SQLite |
| VxData | Stores standardised business transaction data | Deployment-specific VxData schema and permissions | SQL listener and, when deployed, the VxData portal |
| `C:\ProgramData\Velox\` | Shared configuration, certificates, files, schemas, scripts, Help and temporary/runtime data | NTFS rights for interactive and service identities | File-system or share access only |

## Port plan

Record the host and port for each service. Get the database, SMTP, proxy and partner ports from the administrators of those systems.

| Port or channel | Source of value | Verified Velox behaviour |
| --- | --- | --- |
| Velox API listener | **Velox Manager → API Service** | Check the ports selected for Production and Test. Setup starts at 8940 and 8941 and can select the next available ports. |
| Velox Web URL | General Setup domain and port; default web port `443` | Used to derive the web URL and OpenAPI export location. It is not proof that a web server or TLS termination is configured. |
| SQL database | `Connections.json` database profile and driver/provider | Designer and services must reach the selected Config/Log/Data roles. |
| SMTP | General Setup, normally port `587` on the configured-server path | Check the sending mode first. Direct SMTP Relay uses DNS to find the destination. With relay cleared, Velox uses the configured host and port. [Email and SMTP settings](../../administer-velox/general-setup/email-and-smtp.md) |
| Proxy | General Setup host/port | Applied by consumers that read the shared proxy configuration. |
| Transport endpoint | Concrete Transport module | FTP defaults to `21`, SFTP to `22` and POP3 to `110` in reviewed defaults; always use the endpoint owner's approved value. |

:::caution TLS termination is an architecture decision
Current API Service builds can serve HTTPS on the configured API port. Configure the certificate and matching private key for the API hostname. Test the certificate from the client’s network path and verify caller access through the approved gateway. See [API and web settings](../../administer-velox/general-setup/api-and-web.md).
:::

## Validation checklist

1. Resolve the service identities, SQL profiles, ProgramData path and all remote endpoints from the target host.
2. Confirm firewall rules are scoped to the necessary source, destination and port.
3. Confirm the chosen API port is free before service start.
4. Confirm the configuration database is compatible before starting services. Current builds check the selected environment at startup. Apply required database upgrades through the approved upgrade procedure.
5. Record a connection and permission test for each process identity.

Continue with [service accounts](service-accounts.md), [runtime folders](runtime-folders.md) and [service configuration](../install/configure-services.md).
