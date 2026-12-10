---
title: "System and runtime settings"
description: "Configure shared Velox service state, runtime folders, users and diagnostic behaviour."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [General Setup, runtime settings, service users, DefaultFilePath]
---

Use these settings to change how Designer and the services work in the selected environment. After saving, check the result in the application or service that uses the setting.

<span id="runtime-and-service-fields"></span>

## Technical reference

| UI purpose / property | Type and default | Runtime effect and cautions |
| --- | --- | --- |
| Default file path | folder / empty | Resolves `<DEFAULTDIR>` for File Connections and LAN Transports. Non-empty values gain a trailing delimiter. Service identities require access. |
| **Maximum wait before termination** | seconds / `3600` | Sets the number of seconds the service waits for work to finish during shutdown. Allow time for your longest running jobs. |
| Service state | Enabled/disabled / enabled | Controls Velox processing state separately from Windows service start/stop. |
| Background colour | colour / silver | Designer display setting; no integration runtime effect. |

## Behaviour and diagnostics

| Property | Boolean default | Verified effect / qualification |
| --- | --- | --- |
| **Enable detailed system audit** | `true` | Records extra system audit detail. Allow space for the larger log. |
| **Reload modules on errors** | `true` | Discards a failed cached Flow or Transport. The next run loads the saved module again. The Flow and Transport retry settings determine whether another attempt starts. |
| **Cache manually executed Flows** | `false` | Keeps a manual Flow in memory for reuse. Clear it to load the Flow again for the next manual run. |
| **Enable Diff Merge editing** | `false` | Allows editing with the configured comparison and merge tool. Clear it if users should only view differences there. |
| **Enable SQL 2014 (and lower) support** | `false` | Uses queries compatible with SQL Server 2014 or earlier when working with logs. Select it if your Velox databases run on one of those versions. |
| **Enable Debug** | `false` | Writes diagnostic information to the audit log. Turn it off after collecting the information you need. |
| **Enable Mem Check** | `false` | Checks memory use while Velox runs. Processing can slow down while this is enabled. |
| **Output VeloxService memory dump on shutdown** | `false` | When the service shuts down, it writes a diagnostic report to `VeloxServiceShutdownMemoryDump.txt` in its log folder. |

Save, restart/reload the affected process, run a controlled Flow and inspect logs/memory/process behaviour. See [logging and reporting settings](logging-and-reporting.md) for related options.
