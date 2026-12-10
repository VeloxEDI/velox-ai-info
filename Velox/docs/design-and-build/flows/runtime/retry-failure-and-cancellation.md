---
title: "Retry, failure and cancellation"
description: "Configure and recover from whole-Flow retries, reprocess loops, step cancellation, deadlocks and independent Transport retry."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [Flow retry, cancellation, deadlock, reprocess, duplicate]
---

A retry can repeat database updates, files or deliveries that succeeded before a later step failed. Check which effects already exist before enabling another attempt.

## Mechanisms

| Mechanism | Default | Boundary |
| --- | --- | --- |
| **Auto retry** | Cleared; count `3`, wait `5` seconds | Ends the failed attempt and runs the whole Flow again. The retry starts at the first step, including steps that succeeded last time. |
| **Re-run until error/cancelled** | Cleared | Repeats relevant manual/scheduled execution until Duplicate, Cancelled or Error/loop termination. It is not the ordinary monitored/REST/test path. |
| **Continue after previous cancellation** | Cleared | Can clear a cancelled step result so later active work runs when implementation conditions allow. Missing earlier output remains missing. |
| Transport retry | Transport-specific | Retries outbound delivery independently of Flow auto-retry. |

**Infinite Loop Protection** in General Setup limits repetition for **Reprocess until Error/Cancelled**. It defaults to 1,000. If the log says the loop valve activated, check which piece of work each iteration consumed and why the stop condition was never reached before raising the limit. A repeating Sub Action resets its current message status for each pass. Use the earlier log entries to see a warning from a previous pass.

The Designer warns about combining continuous re-run and cancellation continuation. Check the stopping condition in Test before using the combination.

## When an operator cancels a running Flow

Cancellation is cooperative. Velox checks the request between steps and during Map record processing. A call already in progress can take time to return. Wait for the matching execution to finish before replaying its input.

Once the worker observes the request, **Continue after previous cancellation** does not resume it. The Flow skips automatic retry, requests rollback of open transactions and leaves remaining source files and source flags in place. Check the last completed step and any external side effects before releasing the input for another attempt.

## Failure finalisation

Failure requests rollback of database Definition and system transactions, closes/resets data and moves eligible source files to Error. A cancelled deadlock can leave a monitored file in place. None of these actions reverse an already written external file, completed report/email, command process, remote API call or independently delivered Transport message.

## Recovery decision

1. Stop new automated triggers without destroying evidence.
2. Identify the exact attempt, final status and failed step.
3. Check database commit/rollback, file location, command/remote effects and Transport queue/receiver state.
4. Correct the cause and decide whether to resume, manually compensate or replay.
5. Use a unique correlation/business key and verify the outcome after the controlled run.

Never assume an Error means “nothing happened” or that a timeout means the remote system did not process the request. See [status/logging](status-and-logging.md) and [Flow troubleshooting](../../../operate-and-troubleshoot/flow-troubleshooting.md).
