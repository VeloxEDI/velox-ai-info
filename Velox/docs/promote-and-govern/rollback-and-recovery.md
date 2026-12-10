---
title: "Roll back and recover configuration"
description: "Restore an earlier configuration and check for files, messages or database writes that already completed."
sidebar_position: 80
classification: public
status: approved
owner: Cam Hart
keywords: [rollback, recovery, configuration restore, reconciliation]
---

Restore the previous module configuration when a change must be reversed. Check database updates, generated files, sent messages and API calls separately. They may already have reached their destinations.

## Recovery decision

1. Stop new affected work at the safest boundary: disable the trigger/route, stop processing or apply an approved service stop.
2. Preserve Flow, Transport, service, gateway and target-system evidence with correlation identifiers.
3. Determine which configuration rows changed and which external effects completed, failed or remain ambiguous.
4. Choose the approved recovery source: database/configuration backup, prior controlled `.CFG` package or manually reviewed correction. Verify its identity and compatibility.
5. Restore in a controlled context, verify module relations and target-specific values, then refresh/restart consumers.
6. Run a non-destructive check followed by one controlled transaction.
7. Reconcile duplicate/missing external effects before re-enabling ordinary processing.

After a partial import, open each module in the package and identify which changes were saved. Check whether timed-out work reached its destination before importing again or starting another run.

Record the failure, actual rollback scope, affected transactions, validation and follow-up action. See [reprocess and recover](../operate-and-troubleshoot/reprocess-and-recover.md) for workload recovery after configuration is stable.
