---
title: "Operate Velox Designer and engine services"
description: "Understand Designer, Velox Service, Windows service state and Velox processing state."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [Velox Designer, Velox Service, service state, IPC]
---

Use Designer to edit and test integrations. Velox Service runs schedules, file monitors and Transport deliveries. A test in Designer uses your Windows account. Service work uses the service account.

| State/control | Meaning | Verification |
| --- | --- | --- |
| Windows service started/stopped | Whether the service process is running | Windows service state and process existence |
| Velox service enabled/disabled | Whether Velox processing is enabled in General Setup/runtime | Designer service status plus absence/presence of new processing |
| Flow/module active/inactive | Whether that configuration is eligible for runtime managers/use | Reopen the module, check **Active**, then look in the manager or log for its next run. |
| Designer open/closed | Interactive process only | Does not prove background services are healthy |

Open **Velox Manager** as an administrator and choose **Service users** in the main sidebar. Enter Windows account names separated by semicolons. Saving gives those accounts permission to start, stop and query Velox services for every local instance, including Production and Test. New instances inherit the same list when their services are installed. To withdraw a grant, remove the account and save. Access granted separately through Windows can still apply. Designer checks the current user’s Windows service rights when enabling start, stop and restart. It uses instance- and environment-specific IPC for engine operations.

After a module or Flow change, verify the owning service has resynchronised it. The core Velox Service implements relevant change/enable/disable operations, but live behaviour remains type-specific; restart gracefully when the concrete guide requires it.
