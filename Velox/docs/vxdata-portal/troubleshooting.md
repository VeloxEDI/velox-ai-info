---
title: "Troubleshoot the VxData portal"
description: "Diagnose portal sign-in, authorisation, transaction, save and Velox Flow-action failures."
sidebar_position: 60
classification: public
status: approved
owner: Cam Hart
keywords: [VxData portal troubleshooting, user party, Velox Flow mapping, save error]
---

Record the portal environment/URL, local and UTC timestamp, signed-in user (not password), role, selected party/transaction identifier, action code and visible status/error before refreshing or repeating an action.

| Symptom | Checks | Safe recovery |
| --- | --- | --- |
| Cannot sign in/session expires | Correct environment, account state, authentication configuration, browser time/cookies and portal logs | Use approved account recovery; do not share credentials/cookies |
| Administration/Dashboard forbidden | Current role claim and `Administrator` assignment | Correct governed role and sign in again; do not bypass controller access |
| Transaction/list empty | Date/status filters/cookies, user-party assignments, application/owner relationships and expected VxData record | Correct filter or assignment; never create a duplicate merely because search is empty |
| Record is read-only/unauthorised | Party ownership, user-party assignment and administrator versus ordinary user behaviour | Correct ownership/assignment or use governed support correction |
| Save fails | Validation message, concurrency/revision/current record, required reference data and database/application logs | Reload current state, reconcile changes and save once; avoid repeated submits |
| Flow entry says the Flow was not found, or **Execute** is missing | The portal looks up the mapping’s Action FID in its connected Velox configuration | Check **Administration > Config > Flows** and the environment used by the portal. |
| Flow is listed but execution or printing fails | Check the service address, the registered `Flow/<Action FID>` path and the required method. A protected endpoint also requires an authorised calling integration. | Record the application response and compare with the service log. Keep endpoint protection in place while resolving compatibility. |
| Portal says success but partner has nothing | Flow log, queued Transport record and receiver acknowledgement | Diagnose Transport separately; do not repeat portal action blindly |

The current Flow bridge can map connectivity failure to a 503-style response and uses a three-minute application client timeout. A timeout does not prove the Velox Flow or external system did nothing. Check [Execution Logs](../operate-and-troubleshoot/execution-logs.md), [Transport Logs](../operate-and-troubleshoot/transport-logs.md) and the target system before retrying.

For escalation include portal build/environment, user role/party (sanitised), transaction/action code, timestamps, HTTP/status message, relevant server log and Velox Flow/Transport identifiers. Remove session cookies, credentials and business payloads. See the [incident evidence checklist](../operate-and-troubleshoot/incident-evidence-checklist.md).
