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

Open **Installed Instances**, edit the instance and choose **Your instance**. New installations select all three services by default. Quick Install shows the same choices on the Windows account page.

When you first edit an imported instance with no saved choices, Manager selects all three main services. It ticks each **Include Test Services** box only if the matching Test service is already installed, even if stopped. If you saved a draft, Manager restores your choices.

| Choice | What Manager installs |
| --- | --- |
| **Install Velox Service** | Production runtime service |
| **Install API Service** | Production API service |
| **Install MCP Service** | One MCP service for AI access to the instance |

The runtime and API rows each have an **Include Test Services** box. Both start clear on a new instance. For example, to run Test flows without a Test API service, tick **Include Test Services** beside **Install Velox Service** only. New Test services use manual startup. Start them when you are ready to run Test processing.

Clear just the Test box to remove that Test service and keep Production. Clearing the main box clears its Test option too. Manager applies the changes after you confirm them. Clear all three main boxes to use Velox manually in Designer. Your instance and databases remain available.

If you clear **Install MCP Service**, confirm that you want to remove MCP or choose **No** to keep it selected. If MCP was already unticked, **Continue** offers to install it. Choose **OK** to tick the box and review your choices, or **No** to continue without AI access. Manager skips this offer if you already confirmed removal.

With any service selected, check the Windows account and password on **Service User**. **Continue** verifies the credentials. Changing the account updates all selected services when you apply the changes. Check database and folder permissions for the new account. Configure the selected listeners on **MCP Service** and **API Service**. Both bind to `127.0.0.1` by default. Review the service changes before confirming.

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
| `-test` | Test service only | Selects Test. Manager includes this standalone flag on a Test runtime or API service. Its absence selects Production. |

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
- Check the processing setting in Designer before starting services. If scheduled or monitored work needs to wait until verification is complete, choose **Services → Disable** first.
- No password, token or private key appears in command output or change evidence.

If a service starts and stops immediately, check the connection key, database/schema availability, service-account rights and ProgramData access before changing product settings. See [service troubleshooting](../../operate-and-troubleshoot/service-troubleshooting.md).
