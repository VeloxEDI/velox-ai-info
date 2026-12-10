---
title: "Flow status and logging"
description: "Interpret Flow status severity, saved-log filters, detail controls, notifications and file/Transport log events."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Flow status, execution log, logging, notification, Business Issue]
---

Check the most severe status recorded during the run. A later successful step can leave an earlier warning or error as the final result.

| User-facing status | Meaning for investigation |
| --- | --- |
| **Ok** | Configured attempt completed without a more severe recorded result; still verify asynchronous Transport/business outcome. |
| **Warning** | Work completed with a condition requiring review. |
| **Business Issue** | Data/business condition prevented the intended result. |
| **Duplicate** | Duplicate logic identified work that must be reconciled rather than blindly replayed. |
| **Cancelled** | Execution was intentionally/conditionally stopped or had no executable work. |
| **System Error** | Technical failure; earlier external effects may remain. |

## Default persistence and notification

New Flows save logs for Ok, Warning, Business Issue, Duplicate and System Error; Cancelled is not selected. Notifications default to Warning, Business Issue, Duplicate and System Error; Ok and Cancelled are clear. The Flow can use default administrator/notification addresses or Flow-specific values.

A selected status requests a notification. The Flow notification path can finish even when the sender reports a problem. To verify delivery, match the log number and time to the [notification](../../../operate-and-troubleshoot/execution-logs.md#match-a-notification-to-a-run) and check the destination mailbox or mail-system trace.

## Detail controls

New Flows enable SQL, HTTP communication and Transport trace logging. File Data logging starts off. Detailed logs can include headers, credentials and file contents. Limit access to the log and turn off extra detail when the investigation ends.

File and Transport event records connect the Flow attempt with subsequent file movement/delivery processing. Use them with the final status and receiver evidence. REST failure can return a problem-details-style JSON response built from logged errors; sanitise client-visible messages.

See [Execution Logs](../../../operate-and-troubleshoot/execution-logs.md) and [retry/failure](retry-failure-and-cancellation.md).
