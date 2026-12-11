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

In **Velox Manager → Databases**, edit the Production or Test Config database and open **Config Git**. Each instance using that key shares the settings and the local configuration folder. Choose **Automatic** to edit the repository, credentials and agent instructions. Choose **None** to hide all three and keep the saved repository and instructions. Quick Install sets the initial **Git Mode** to **Automatic** when you supply a path and **None** when you leave it empty. In the database editor, choose **Git Mode** independently. You can keep the path, select **None**, and handle commits and pushes with your own Git client.

For an HTTPS repository, leave **GIT Credentials** set to **Windows account (Git Credential Manager)** to use the identity of the account running Designer or the Velox service. For a service or customer with a separate identity, select **Custom User / Token** to show the username and password or access token fields. Enter the credentials and save. When editing the same repository and username, leave the token blank to keep it. Select the Windows account option and save to remove the override.

The branch defaults to `main`. For an existing working copy, check out the matching branch before using Velox Git commands. Blank commit author fields use Git’s configured `user.name` and `user.email`. The **Agent instructions** field edits the guidance shared by that database.

| Mode | What to expect |
| --- | --- |
| None | Saving a module updates the database and its local file copy. Deleting the module removes its local copy. Git stays disabled. |
| Automatic | Velox writes the module copy, commits locally and queues a push when a remote is configured. Check the remote result separately. |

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
