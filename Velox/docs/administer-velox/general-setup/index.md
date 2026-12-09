---
title: "Configure General Setup"
description: "Configure verified global Velox settings safely"
sidebar_position: 10
slug: /administration/general-setup
classification: public
status: approved
owner: Cam Hart
keywords: [general-setup, configuration, administrator]
---

General Setup contains configuration shared by the selected Velox context. A change can affect Designer, Velox Service, API Service and multiple integrations.

## Choose what happens when you save

When Velox Manager creates configuration databases, you can enter a Config Git path for Production, Test or both. A path selects **Automatic Commit** for that environment. A blank field selects **None**.

In **Velox → Config GIT**, check the mode for the selected environment. The configuration database holds the saved module. The Git mode determines how its file copy reaches a shared repository.

| Mode | What to expect |
| --- | --- |
| None | Saving a module updates the database and its local file copy. Deleting the module removes its local copy. Git stays disabled. |
| Automatic Commit | Velox writes the module copy, commits locally and queues a push when a remote is configured. Check the remote result separately. |
| Manual Commit | Velox writes the copy. Use **Config → Review Changes** and **Commit GIT** to review the pending files. |
| Externally Managed | Velox writes the copy. Use your external Git client to review, commit and push. |

If a push fails, reopen the module in the same environment to check the database save. Review the local commit before retrying the push. For site-specific agent instructions and notes, see [Velox MCP](../../technical-reference/velox-mcp.md).

## Safe workflow

1. Confirm the system connection and test/production context.
2. Record or export the current settings and identify affected services and modules.
3. Change one reviewed setting group at a time. Use environment-approved paths, addresses and identities; never copy secrets into a change record.
4. Save, refresh or restart the affected runtime as required, then test one representative integration.
5. Promote the reviewed change rather than recreating it manually in production where a governed promotion path exists.

General Setup controls shared paths, runtime/log behaviour, notifications, service/API behaviour and other system-wide options. Use the complete group references below rather than guessing from an unfamiliar label:

- [System and runtime](system-and-runtime.md)
- [Database](database.md)
- [Email and SMTP](email-and-smtp.md)
- [Network and proxy](network-and-proxy.md)
- [API and web](api-and-web.md)
- [Retry, cache and performance](retry-cache-and-performance.md)
- [Logging and reporting](logging-and-reporting.md)

If a change fails, restore the recorded value, reload the affected runtime and verify logs. A saved value is not proof that the service account can access a folder, database or endpoint.

- [Configuration contexts](../environments/index.md)
- [Control services](../service-control/index.md)
