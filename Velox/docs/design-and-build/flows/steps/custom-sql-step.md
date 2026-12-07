---
title: "Configure a Custom SQL step"
description: "Execute reviewed tag-processed SQL against database Flow data with explicit transaction, permission and retry controls."
sidebar_position: 90
classification: public
status: approved
owner: Cam Hart
keywords: [Custom SQL step, SQL command, transaction, DB Definition]
---

Use a Custom SQL step to run a statement on the first DB Connection in the selected DB Definition. Choose the Flow data item for that Definition. When transactions are enabled, the Flow requests commit or rollback at the end of the attempt.

| Field | Default | Contract |
| --- | --- | --- |
| **Source Data** | None | Required DB Definition item and its Connection(s). |
| **SQL command** / `SQLCommand` | Empty | Enter the statement to execute. A blank command cancels the step before it opens the source. |
| **Active** | Selected | Clear while an unreviewed statement is saved. |

## Controls

- Prefer Definition criteria/parameters and database parameterisation patterns over embedding data in SQL text.
- Treat tag substitution as string construction, not automatic SQL-injection protection.
- Grant only the database permissions required by the statement.
- Test affected-row counts, nulls, duplicate keys, deadlocks/timeouts and a forced later-step failure.
- Confirm rollback with the actual Connection; **Disable transactions** on that Connection changes the safety boundary.
- SQL logging defaults on at Flow level and can expose statements/values. Restrict and sanitise log access.

A later failure normally requests rollback of DB Definition and system database transactions, but cannot undo commands, files, remote calls or independently committed work. Automatic retry can execute SQL again after an uncertain database/network result; design idempotency or reconciliation before enabling it. See [database data items](../data/database-data-items.md) and [transaction semantics](../runtime/ordering-concurrency-and-transactions.md).
