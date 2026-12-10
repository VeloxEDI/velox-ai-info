---
title: "Flow performance considerations"
description: "Tune Velox Flow concurrency, data volume, logging, connections and external waits without weakening correctness."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [Flow performance, concurrency, logging volume, connection pool, file size]
---

Measure one slow run before changing thread limits or log detail. Find the step that takes the most time. Compare its duration and output after changing one setting.

## Main controls and costs

| Area | Cost/risk | Safer approach |
| --- | --- | --- |
| `MaxThreadsPerAction` | More concurrent database sessions, memory, files and receiver calls | Start at default `1`; increase only with input claiming, output uniqueness and load tests. REST requires separate upstream limiting. |
| DB Connection | Opening a new database session takes time. Many simultaneous runs can use all available sessions. | Check **Disconnect after use** and the Flow thread limit. Compare open sessions and run time on the service host. |
| Definition/query breadth | Large datasets increase memory, transaction duration and log/report work | Filter at source, expose only required fields and process bounded batches where the design supports it. |
| SQL/HTTP/file/Transport detail logs | Database/storage growth and sensitive-data exposure | Capture only needed evidence for a bounded period. File Data defaults off for good reason. |
| Command waiting/delay | Worker remains occupied; fixed delay does not establish readiness | Use synchronous completion/exit checks or a reliable downstream signal. |
| Automatic retry | Repeats load and external effects during an outage | Use bounded backoff, idempotency and operational stop conditions. |
| File size/encoding/schema validation | Parser memory/CPU and potentially expensive malformed input | Test maximum accepted size and reject/limit untrusted inputs at the boundary. |

## Measurement checklist

Record when the trigger fired, when the first step started and when the last step finished. Count the rows or files in that run. If it queued a delivery, measure the time to receiver acknowledgement separately. Repeat with the same input after changing a setting.

Thread cleanup releases per-thread SQL/system pools after execution; a stuck external wait or very large in-memory data set can still hold resources for the run. See [ordering/concurrency](ordering-concurrency-and-transactions.md), [database Connection settings](../../connections/database/index.md#advanced-settings) and [operations monitoring](../../../operate-and-troubleshoot/index.md).
