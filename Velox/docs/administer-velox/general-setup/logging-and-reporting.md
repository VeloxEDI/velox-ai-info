---
title: "Logging and reporting settings"
description: "Configure shared Velox audit, debug and user-reporting behaviour."
sidebar_position: 80
classification: public
status: approved
owner: Cam Hart
keywords: [logging, audit, reporting, debug, General Setup]
---

Choose the log detail you need to diagnose a specific run. Extra logging can slow processing and record message contents or credentials. Turn it off when the investigation ends.

## Technical reference

| Property | Default | Verified behaviour / qualification |
| --- | --- | --- |
| **Enable detailed system audit** | `true` | Records extra system audit detail. Allow space for the larger log. |
| **Enable user reporting of Log information** | `false` | Makes the reporting preference available to scripts. Selecting it alone does not generate or send a report. |
| **Enable Debug** | `false` | Writes diagnostic information to the audit log. Turn it off after collecting the information you need. |
| **Enable Mem Check** | `false` | Checks memory use while Velox runs. Processing can slow down while this is enabled. |
| **Output VeloxService memory dump on shutdown** | `false` | When the service shuts down, it writes a diagnostic report to `VeloxServiceShutdownMemoryDump.txt` in its log folder. |
| **Enable SQL 2014 (and lower) support** | `false` | Uses queries compatible with SQL Server 2014 or earlier when working with logs. Select it if your Velox databases run on one of those versions. |

## Operational procedure

1. Identify the Flow, Transport or service you need to inspect. Note its name and run time.
2. Record baseline log volume and available storage.
3. Enable only the required setting in test, reproduce the scenario and collect a sanitised excerpt.
4. Restore normal settings, restart/reload the affected runtime and verify normal processing.
5. Keep the run and Transport record numbers with the error. Remove message contents and credentials from any log you share.

Use [Execution Logs](../../operate-and-troubleshoot/execution-logs.md) and [diagnostics](../../operate-and-troubleshoot/diagnostics.md) for interpretation.
