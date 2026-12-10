---
title: "Map runtime and troubleshooting"
description: "Find the first failing Map step and check its source fields, destination records and saved output."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Map runtime, Map error, destination save, record count]
---

Start with the failing Map step in the Flow log. Check that its source opens for reading and its destination opens for writing before investigating individual field mappings.

## Runtime boundaries

- Use **Test Map** to preview the destination rows in Designer. Use a Test Flow with an isolated destination to check what the Map actually saves.
- A Flow step uses real Definitions. Database-backed destination changes participate in the Flow's later commit/rollback path unless transactions are disabled or work commits independently.
- File output is not a database transaction and can exist even if later work fails.
- Flow Test Run requests database rollback and suppresses normal file movement, but an individual script/module can still perform external effects. Use isolated destinations.
- Record/view counters and `SaveData` are reset for an execution; they are not long-lived business totals.

## Diagnose

| Symptom | Check |
| --- | --- |
| Map cannot open | Source/destination Definition availability, Connection permissions and synchronised structure. |
| Field missing/out of sync | Definition rename/removal, view relationship and saved field-name mapping. |
| No output | An empty source normally cancels before mapping. Check **Ignore empty source data** if Map logic must run with zero source records. A script can set `SaveData` to false and skip the final write even when the log is successful. |
| Wrong detail relationship | Parent/detail view mappings, key mapping and record-level events. |
| Destination is already populated | Check the destination Definition’s search criteria. Its master views must open empty on the initial check. Velox remembers a successful check on that Definition so later Map steps can add to the same output. |
| Duplicate destination | Reconcile the prior attempt, retry settings and destination keys before replay. |
| Formula error | Compile in exact event scope; inspect types, nulls, Scriptlet and Variable Group references. |

Before rerunning, establish whether the first attempt wrote database rows or files. See [Flow transactions/retry](../../flows/runtime/ordering-concurrency-and-transactions.md) and [Map step](../../flows/steps/map-step.md).
