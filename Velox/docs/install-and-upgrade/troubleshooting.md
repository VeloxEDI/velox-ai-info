---
title: "Troubleshoot installation and upgrades"
description: "Diagnose Velox installation, service-start, database and post-upgrade failures safely."
sidebar_position: 90
classification: public
status: approved
owner: Cam Hart
keywords: [installation troubleshooting, upgrade failure, Velox service]
---

Record the first installation error and the step that produced it. Check that step before you repeat Setup or deploy the instance again.

| Symptom | Likely causes | Safe diagnostic | Resolution and verification |
| --- | --- | --- | --- |
| Designer cannot load a system connection | Missing/invalid `Connections.json`, blank DisplayName, zero ConfigNum, unresolved database key or driver problem | Open the catalogue for this instance. Check that the selected key exists and that your Windows account can reach its database. | Correct the connection or driver, reopen Designer and check the environment name. |
| Service starts then stops | Wrong connection key, service arguments, schema or account access | Match the registered executable, `-c="Example"`, optional `-test` and `-n="Example Instance"` to the intended instance. Read the first startup error. | Correct the reported dependency and start once. If Windows rejected a rotated password, [update the stored service password](plan/service-accounts.md#update-the-stored-password-for-a-managed-instance). |
| API port does not listen | Port conflict, wrong service instance/key, listener startup failure | Check the configured port and owning process; review API Service startup log | Free/change the port, restart API Service and test a controlled REST Flow |
| Files/configuration disappeared after install | Environment-owned ProgramData was overwritten by defaults | Stop processing and compare secure backup to current files | Restore reviewed files, reapply only required release assets, then revalidate |
| Manager refuses a fresh configuration target | The selected database already contains objects and its Velox version cannot be read, or its configuration needs an upgrade | Verify the instance, environment and database name, then distinguish a new empty target from an existing configuration. | Select the intended empty database for a new installation or follow the [reviewed upgrade procedure](upgrade/upgrade-procedure.md) for an existing one. Preserve the occupied database. |
| Post-upgrade modules fail to load | Schema/version mismatch, missing dependency or module-stream conversion issue | Preserve the exact module/error and compare applied release steps | Stop services, correct/roll back using the release plan, then retest isolated modules |
| Flow succeeds but external delivery is missing | Outbound send is asynchronous | Inspect Transport Logs, attempts and next-attempt time | Correct the Transport/dependency and use the appropriate transport retry path |

Collect release/version, bitness, connection key (not secrets), service name/state/parameters, first error, database-update record, relevant Flow/Transport identifiers and a sanitised log excerpt. Continue with [service troubleshooting](../operate-and-troubleshoot/service-troubleshooting.md) for established installations.
