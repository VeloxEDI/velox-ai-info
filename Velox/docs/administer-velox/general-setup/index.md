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

Open General Setup to change settings shared by Designer, the services and Flows in this environment. Check which integrations will use a new value before saving it.

## Choose what happens when you save

In Velox Manager, open the Config database in the database editor and set **Config Git path**. The adjacent **Agent instructions** field edits the site guidance in that database’s AGENTS.md. Quick Deploy also asks for a path for each new Production and Test Config database. Git repositories are recommended and optional. A path selects **Automatic Commit**. A blank field selects **None** and still writes local configuration files. Instances on this computer that use the same database key share `%ProgramData%\VeloxManager\Data\<database key>\Config`.

| Mode | What to expect |
| --- | --- |
| None | Saving a module updates the database and its local file copy. Deleting the module removes its local copy. Git stays disabled. |
| Automatic Commit | Velox writes the module copy, commits locally and queues a push when a remote is configured. Check the remote result separately. |

If a push fails, reopen the module in the same environment to check the database save. Review the local commit before retrying the push. For site-specific agent instructions and notes, see [Velox MCP](../../technical-reference/velox-mcp.md).

## Safe workflow

1. Confirm the system connection and test/production context.
2. Record or export the current settings and identify affected services and modules.
3. Change one reviewed setting group at a time. Use environment-approved paths, addresses and identities; never copy secrets into a change record.
4. Save, refresh or restart the affected runtime as required, then test one representative integration.
5. Use the module’s promotion command when it is available. Check the saved value in Production.

## Technical reference

Choose the group that contains the field you want to change.

- [AI providers and Azure Key Vault](ai-and-azure.md)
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
