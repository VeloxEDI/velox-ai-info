---
title: SQLite Connection
description: Connect a Velox DB Definition to a SQLite file and verify that Designer and the service open the intended database.
sidebar_position: 55
classification: public
status: approved
owner: Cam Hart
keywords: [SQLite, DB Connection, Database Name, Test]
---

Choose **SQLite** for a DB Connection that opens a SQLite database file. If you need the instance’s existing business or configuration database, first check the managed **_Data** or **_Config** connection for the selected environment. To change a managed database assignment, use the [instance database procedure](../../../install-and-upgrade/install/configure-databases.md).

1. Open **Data Connections → DB Connections** in Test. Create a connection and give it a name that identifies its purpose.
2. Select **SQLite** under **Method**. Enter the intended database file in **Database Name**. Use an absolute path that the runtime identity can access. Check that the expected file exists before selecting **Test**.
3. Leave **Other Parameters** empty unless your deployment requires a specific SQLite driver setting. A parameter named `Database` can override the file entered in **Database Name**. Review both places if the test opens an unexpected database.
4. Select **Test**, then save. Use a [DB Definition](../../data-definitions/database-definitions.md) to read an expected table and a known test record. Successful connection alone cannot distinguish the intended database from another readable SQLite file.

If Designer succeeds and a service-run Flow fails, check the path and file access on the service host under its Windows account. For a write, verify the service can also write to the containing folder and verify the resulting record in the intended Test file.
