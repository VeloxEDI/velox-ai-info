---
title: "Control Velox services"
description: "Start, stop, restart, enable and disable Velox processing safely"
sidebar_position: 10
slug: /administration/service-control
classification: public
status: approved
owner: Cam Hart
keywords: [service, api-service, operations]
---

Choose Velox Service for schedules, file monitoring and Transport delivery. Choose Velox API Service for REST Flows. After starting a Windows service, check that Velox has also started processing work.

## Planned stop or restart

1. Identify the service instance, connection/context and active work.
2. Prevent new work by disabling Velox processing or upstream triggers where available.
3. Allow active work to finish or record the approved interruption decision.
4. Stop the Windows service and confirm it has stopped.
5. Perform the change, start the service and inspect startup logs.
6. Confirm configuration loaded, run a controlled health check, then re-enable work gradually.

During a stop, allow running database, file and network work to finish. If the service fails to restart, leave its triggers off. Check the account, executable path and access to its configured database.

- [Designer and engine services](designer-and-engine-services.md)
- [Velox API Service](api-service.md)
- [Safe start, stop and recovery](safe-start-stop-and-recovery.md)
- [Daily operations](../../operate-and-troubleshoot/daily-operations.md)
- [Service troubleshooting](../../operate-and-troubleshoot/service-troubleshooting.md)
