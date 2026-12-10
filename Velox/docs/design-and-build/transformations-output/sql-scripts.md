---
title: "Configure SQL Scripts"
description: "Save SQL for reuse in Designer, run it against a selected DB Connection and check the result."
sidebar_position: 30
slug: /transform-output/sql-scripts
classification: public
status: approved
owner: Cam Hart
keywords:
  - "sql-script"
  - "database"
  - "query"
---

Use a saved SQL Script to query a selected database in Designer. Review the connection and the highlighted text before choosing **Execute**.

Saving a SQL Script stores the text for later use. To execute SQL as part of a Flow, use a [Custom SQL step](../flows/steps/custom-sql-step.md). The step has its own SQL text.

:::danger SQL execution can immediately expose or change data
**Execute** runs the highlighted SQL, or the entire editor when nothing is highlighted. A batch can include several statements. Designer groups its `INSERT`, `UPDATE` and `DELETE` statements in one transaction for **Commit** or **Rollback**. Stored procedures can still make changes outside that transaction boundary. Use a least-privilege test database and review the SQL that will run before execution.
:::

<span id="scope"></span>

<span id="settings-and-controls"></span>

## Technical reference

| Setting or control | Accepted value | Effect and constraints |
| --- | --- | --- |
| **SQL Script Name** | Distinctive module name | Identifies the saved workspace in Designer and configuration export/import. |
| **DB Connection** | Existing DB Connection | Supplies the database, driver and credentials used for interactive execution. |
| SQL editor | SQL text | Holds the full script. Highlight part of it to run just that part. |
| **Execute** | Selection or entire editor | Runs statements in order. Recognises statements beginning with `SELECT`, `WITH`, `INSERT`, `UPDATE`, `DELETE`, `EXEC` or `EXECUTE` after leading comments. Other statement types are rejected as unknown by this screen. |
| **Commit** | Available after recognised data modification | Commits the current interactive transaction. Confirm the affected rows first. |
| **Rollback** | Available after recognised data modification | Rolls back the current interactive transaction. It cannot reverse independent effects performed by a stored procedure or external system. |
| **Explore Database** | Selected DB Connection | Opens database exploration for the configured connection. |
| **Save** / **Quick Save** | Current name, connection and editor text | Persists the module; it does not execute the text. |
| **Folder** | Designer folder | Sets where the saved query appears in the tree. |
| **Notes** | Text | Record the intended database and how to check the result before committing changes. |

## Controlled procedure

1. Create a **SQL Script**, enter its name and choose a tested **DB Connection**.
2. Write or paste reviewed SQL without credentials, production identifiers or customer data in comments.
3. Separate statements with semicolons. Highlight the statements you want to run, or clear the selection to run them all. Confirm the active **DB Connection**.
4. Choose **Execute**. Open the numbered result tabs to inspect each query. The numbers match statement positions. The output lists how many rows each statement returned or affected.
5. For an `INSERT`, `UPDATE` or `DELETE`, select **Execute**, verify **Rows Affected**, then choose **Rollback** unless the change is explicitly approved. Choose **Commit** only after independent verification.
6. Save the SQL Script to use it again. In **Notes**, identify the intended database, the values to supply and which rows it can change.

## Example

In a SQL Server Test connection, run this query to check which database is open.

```sql
-- The result tab should show the name of your Test database.
SELECT DB_NAME() AS DatabaseName;
```

## Constraints and failure behaviour

- Each execution replaces the previous result tabs. A selection containing only whitespace runs no SQL.
- Starting another batch rolls back pending changes from the previous batch in that window.
- If a database statement fails, execution stops there. Earlier query results stay available, and Designer rolls back pending changes from the failed batch.
- `SELECT` and `WITH` display results. Stored-procedure execution can return results but may also have database or external side effects.
- Database permissions, dialect, parameter syntax and transaction semantics come from the selected DB Connection and database platform.

## Related references

- [Configure a DB Connection](../connections/database/index.md)
- [Configure Flow steps](../flows/steps/index.md)
- [Security boundaries](../../technical-reference/security-boundaries.md)
