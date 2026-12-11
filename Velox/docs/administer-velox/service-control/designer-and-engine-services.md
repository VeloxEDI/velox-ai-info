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

In **Velox Manager**, choose **Service users** in the sidebar. Each row shows one Windows user or group. Enter an account name and choose **Add**, or choose **Add Current User** for the Windows account you are using. Manager asks whether to allow that account to start and stop all local Velox services. To withdraw a grant, select its row and choose **Remove**. Manager asks you to confirm the account to remove. For either change, **No** returns you to the list. **Yes** continues to Windows administrator approval if needed.

After you approve the Windows prompt, Manager reopens on the same page with **(Administrator)** in its title. You can change other accounts or manage instances with the same approval until you close Manager. If you have other Manager editors open, save and close them before switching to administrator mode.

Each change applies to the start, stop and query permissions for every local Velox instance, including Production and Test. New instances inherit the same list when their services are installed. If Windows reports that some services could not be updated, resolve the reported error and choose **Retry**. Access granted separately through Windows can still apply. Designer checks the current user’s Windows service rights when enabling start, stop and restart. It uses instance- and environment-specific IPC for engine operations.

After a module or Flow change, verify the owning service has resynchronised it. The core Velox Service implements relevant change/enable/disable operations, but live behaviour remains type-specific; restart gracefully when the concrete guide requires it.
