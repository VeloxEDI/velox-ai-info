---
title: "Ordering, concurrency and transactions"
description: "Understand sequential Flow steps, concurrent Flow attempts, per-Flow limits and database/file transaction boundaries."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [Flow ordering, concurrency, MaxThreadsPerAction, semaphore, transaction]
---

Velox runs the active steps of one attempt in order. Two attempts can run at the same time. Give each its own input and output names if they can overlap.

## Ordering within an attempt

Velox runs active steps in list order. **Wait for command to finish** controls whether the next step waits for an external program. An outbound Transport step queues the file. The Transport sends it separately. Check the Flow’s cancellation setting when a step returns Cancelled.

Sub Actions execute synchronously at their list position. Linked successor Flows execute only after successful completion, in configured link order.

## Concurrent attempts

**Maximum threads per Flow** defaults to `1`. A scheduled run can wait up to an hour for a place. A file monitor keeps pending filenames in its queue until a place opens or monitoring stops. A limit of one lets the monitor process one file at a time.

Each manual start is independent. Check for an existing run before starting the same input again, particularly if the Flow writes a file, posts database records or sends a message.

REST requests can overlap even when **Maximum threads per Flow** is one. Set the request limit at the gateway if a downstream system can handle only one request at a time.

## Transaction boundaries

| Resource | Success | Failure or test | Important limit |
| --- | --- | --- | --- |
| DB Definition Connections | Commit the transaction | Request rollback | Check whether transactions are enabled on the connection. Independently committed work remains in place. |
| System configuration database connection | Commit | Roll back | Used by applicable runtime/system writes. |
| Source files | Eligible inputs move to Audit or Transport. | Ordinary failures move eligible inputs to Error. A Test Run skips the move. | A user cancellation skips remaining file and flag updates. A cancelled deadlock can also leave the input in place. Check its actual location before retrying. |
| Command/report/remote script effects | Already performed | Not automatically undone | Require their own idempotency/recovery. |
| Outbound Transport | Work registered, later delivered | Depends on when failure occurs | Flow and Transport retries are separate. |

Before increasing concurrency, prove that input claiming, output naming, database isolation, script/module state and receiver idempotency remain correct. See [performance](performance-considerations.md) and [file locking](../../connections/file/locking-retries-and-failure.md).
