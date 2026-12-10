---
title: "Environment-specific credentials and values"
description: "Manage credentials, Variable Groups and other environment-specific Velox values without copying secrets between contexts."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [credentials, variables, environment-specific values, secrets]
---

Keep separate addresses, credentials, certificates and variable values for Test and Production. Before promotion, check which values must come from the destination environment.

## Value locations

| Location | Typical values | Change/reload boundary |
| --- | --- | --- |
| `Connections.json` | Config/Log/Data hosts, databases and authentication | Reload by restarting/reopening the consuming process |
| General Setup | SMTP, proxy, API/web, Azure/key-vault, certificates and shared runtime settings | Many consumers load at process/service startup; use the setting-specific page |
| DB/Transport modules | Endpoint, username, encrypted password, TLS/key files and protocol options | Save module; restart or resynchronise the owning service when live refresh is not verified |
| Variable Groups | Typed values referenced by tags and scripts | Test and Production keep separate caches. Switching away and back is not a refresh. Reopen the saved group in the intended environment when checking a value. |
| Windows/service configuration | Service identity, environment variables and service parameters | Windows/service restart |

## Rules

- Never paste production credentials into test to make a test pass.
- Store module credentials in their intended Velox controls. For a Windows service account password change, use the [managed instance password procedure](../../install-and-upgrade/plan/service-accounts.md#update-the-stored-password-for-a-managed-instance).
- Keep private keys and credential-bearing configuration readable only by the required identities.
- Use clear environment-specific names and validate actual endpoints after promotion.
- Treat exports as sensitive: configuration templates can contain dependency and environment information.

Run a Test Flow with the account that normally runs it. For example, after changing a certificate path, check that Velox Service can read the new file.
