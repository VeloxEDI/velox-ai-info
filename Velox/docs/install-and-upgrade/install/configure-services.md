---
title: "Configure Velox services"
description: "Configure Velox Service and Velox API Service with the correct connection key, identity and runtime access."
sidebar_position: 30
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox Service, Velox API Service, Windows service, connection key]
---

Choose the connection and environment for each Windows service. Check that the service account can read its configuration, open its databases and use its working folders.

## Instances deployed with Manager

Manager selects the runtime, API and MCP services by default. On **Your instance** or the Quick Install account page, clear the services you do not need. Keep at least one selected. Setup skips the configuration pages for omitted services. In **Installed Instances**, edit the instance to configure **MCP Service** and **API Service**. Both listen on `127.0.0.1` by default. Check the account and folder permissions before deploying.

## Before configuring services manually

- Use an elevated administrator account for service installation or credential changes.
- Complete [service-account planning](../plan/service-accounts.md) and [database configuration](configure-databases.md).
- Confirm the selected `Connections.json` **Key** has a non-empty **DisplayName**, non-zero **ConfigNum** and resolvable Config/Test/Log/Data database keys.
- Back up current service configuration before replacing an existing service.

## Runtime and API service parameters

| Parameter | Requirement | Effect |
| --- | --- | --- |
| `-c="Example"` | Required | Selects the key named `Example` in the active connection catalogue. Use the actual instance key. The equals sign and value are part of the same argument. |
| `-n="Example Integration"` | Required | Supplies the instance display name. Quote names containing spaces. |
| `-test` | Test service only | Selects Test. Manager includes this standalone flag on a staged Test runtime or API service. Its absence selects Production. |

## Configure and start

1. Open Velox Designer for the intended connection and environment.
2. Review the API listener in Manager under **API Service**. In Designer’s General Setup, check service state, outbound retries and shutdown timeout.
3. Install or update Velox Service and, where REST Flows are required, Velox API Service using the approved service identity.
4. Grant **Log on as a service** and only the database, ProgramData and endpoint permissions the process needs.
5. Confirm the service image path and parameters contain the intended connection key, unique name and environment selection.
6. Start one service at a time. Check Windows service state and the Velox/system logs before starting the next.
7. In Designer, use **Service > View Processes** or the relevant status action to confirm communication with the correct service instance.

## Verify the result

- Velox Service loads the expected active Flows and exposes status/process information.
- Velox API Service listens on the planned port and a controlled REST Flow test returns the documented result.
- Scheduled/monitored work remains disabled until the installation verification is complete.
- No password, token or private key appears in command output or change evidence.

If a service starts and stops immediately, check the connection key, database/schema availability, service-account rights and ProgramData access before changing product settings. See [service troubleshooting](../../operate-and-troubleshoot/service-troubleshooting.md).
