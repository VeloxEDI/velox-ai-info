---
title: "Retry, cache and performance settings"
description: "Configure shared Transport retry, Flow cache and shutdown-wait behaviour without confusing separate retry mechanisms."
sidebar_position: 70
classification: public
status: approved
owner: Cam Hart
keywords: [retry settings, cache, performance, Transport attempts]
---

Set the time between outbound delivery attempts and the maximum number of attempts. Retrying a Transport sends the queued item again. Retrying the Flow can create another item.

## Technical reference

| Property | Type/default | Runtime effect |
| --- | --- | --- |
| **Outbound Transport attempt interval** | Seconds / `20` | Sets the time between checks for queued outbound items that are ready to send. |
| **Maximum Transport attempts** | integer / `7` | Limits how many times Velox tries to send a queued item before marking the delivery as failed. |
| **Cache manually executed Flows** | Boolean / `false` | Keeps a manual Flow in memory for reuse. Clear it to load the Flow again for the next manual run. |
| **Reload modules on errors** | Boolean / `true` | Discards a failed cached Flow or Transport. The next run loads the saved module again. The Flow and Transport retry settings determine whether another attempt starts. |
| **Maximum wait before termination** | seconds / `3600` | Sets the number of seconds the service waits for work to finish during shutdown. Allow time for your longest running jobs. |
| **Infinite Loop Protection** | `1000`, configurable from `1` to `100000` | Limits repeated execution under **Reprocess until Error/Cancelled**. A loop-valve error names the Flow. Inspect what each pass consumed before increasing the limit. |

## Change safely

1. Establish current queue depth, attempt counts, Flow duration and service state.
2. Change one value in test and create a controlled success and failure.
3. Inspect Flow Logs and Transport Logs separately, including attempts and next-attempt time.
4. Restart/reload the relevant service and confirm the stored value is active.
5. Watch for duplicate deliveries, queue growth, resource pressure and unexpectedly terminated work.

Do not reduce retry intervals to mask an endpoint outage. Fix the dependency and choose a retry profile that the endpoint and business process can tolerate.
