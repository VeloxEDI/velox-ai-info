---
title: SQLite Connection
description: Connect a Velox DB Definition to a SQLite file and verify that Designer and the service open the intended database.
sidebar_position: 55
classification: public
status: approved
owner: Cam Hart
keywords: [SQLite, DB Connection, Database Name, Test]
---

Use **SQLite** to open a database file. For the instance’s business or configuration database, first check **_Data** or **_Config** in the selected environment. To change that assignment, see [Configure instance databases](../../../install-and-upgrade/install/configure-databases.md).

1. Open **Data Connections → DB Connections** in Test. Create a connection and give it a name that identifies its purpose.
2. Select **SQLite** under **Method**. Enter the intended database file in **Database Name**. Use an absolute path that the runtime identity can access. Check that the expected file exists before selecting **Test**.
3. Leave **Other Parameters** empty unless your deployment requires a specific SQLite driver setting. A parameter named `Database` can override the file entered in **Database Name**. Review both places if the test opens an unexpected database.
4. Select **Test**, then save. Use a [DB Definition](../../data-definitions/database-definitions.md) to read an expected table and a known test record. Successful connection alone cannot distinguish the intended database from another readable SQLite file.

If Designer succeeds and a service-run Flow fails, check the path and file access on the service host under its Windows account. For a write, verify the service can also write to the containing folder and verify the resulting record in the intended Test file.

## Technical reference

| Property | Effect |
| --- | --- |
| **Database Name** | Enter the path to the SQLite database file. Use a path the service account can read. For writes, it also needs access to the containing folder. |
| **Other Parameters** | Passes named settings to the SQLite driver. A parameter named `Database` takes priority over **Database Name**. |
| **Server Name / User Name / Password** | SQLite opens the file in **Database Name** under the Windows account running Velox. Leave these network login fields empty. Control access with permissions on the file and folder. |

See the [shared DB Connection settings](index.md#advanced-settings) for transactions and MCP permissions.
