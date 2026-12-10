---
title: "Reprocess failed work safely"
description: "Retry, rerun or resend work using confirmed controls"
sidebar_position: 60
slug: /operations/reprocess-and-recover
classification: public
status: approved
owner: Cam Hart
keywords:
  - "retry"
  - "rerun"
  - "reprocess"
---

Before reprocessing, check which database updates, files or deliveries already exist. Choose the smallest operation that will complete the missing work.

## Choose the recovery level

| Failure boundary | Preferred recovery decision |
| --- | --- |
| Flow never started | Correct trigger/service/configuration, then run one controlled Flow if input is still valid. |
| Flow failed before external side effects | Correct the cause and rerun only after logs and data state confirm no committed effect. |
| Flow failed after DB/file/message/API effect | Check each destination. Repeat only the part that is missing or arrange to reverse the earlier result. |
| Outbound Transport queued/failed | Use the Transport record's retry/recovery path after receiver reconciliation; avoid recreating the Flow output. |
| Timeout/connection loss | Treat result as ambiguous until the destination confirms acceptance/non-acceptance. |
| Deadlock cancellation | Confirm automatic retry state/attempts and idempotency before manual replay. |

## Controlled procedure

1. Pause the affected work. Record Flow/Transport numbers, files, business keys and target evidence.
2. Find the first failure boundary and list completed/unknown/not-started effects.
3. Correct the setting, connection or input that caused the failure and validate it non-destructively.
4. Select the narrowest supported replay, retry, resend, repair or compensation.
5. Process one item with enhanced monitoring; verify every destination and duplicate-control key.
6. Release the backlog gradually and monitor attempts, age, throughput and new failures.

<span id="escalation-evidence"></span>

## What to send to support

For each possible duplicate, record what the receiver found and whether you retried it. Keep the original run number with the replacement run number.

<span id="recovery-boundary"></span>

## Resume work

Flow auto-retry and Transport retry are separate mechanisms. Review [retry/failure semantics](../design-and-build/flows/runtime/retry-failure-and-cancellation.md) and [Transport Logs](transport-logs.md).

## Additional AI Info

For an uncertain send, use the original business key, Flow log number and Transport record to trace the same item. Record which side effects are confirmed, still queued or unknown. If a service did not answer the running-action check, keep its state unknown until you have another observation. [MCP investigation examples](../technical-reference/velox-mcp-workflows.md)
