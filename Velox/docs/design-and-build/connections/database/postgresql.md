---
title: "PostgreSQL Connection"
description: "Configure and verify a PostgreSQL database endpoint with Velox's common DB Connection settings."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [PostgreSQL, DB Connection, database endpoint, transaction isolation]
---

Select **PostgreSQL** to connect a Flow to a PostgreSQL database. Enter the host, database and credentials, then test the connection with the account the Flow will use.

| Setting | Default | Guidance |
| --- | --- | --- |
| **Server Name** | Empty | Reviewed PostgreSQL host or endpoint. |
| **Database Name** | Empty | Database selected for the connection. |
| **User Name** / **Password** | Empty | Least-privilege runtime identity. The saved DB password is encrypted but must still be protected. |
| **Other parameters** | Empty | Provider-specific values, including any approved port or TLS options required by the deployed component. Do not copy unreviewed connection strings. |
| **Disconnect after use** | Cleared | Closes after use when enabled. |
| **Persistent connection** | Cleared | Enables persistent/pool behaviour; minimum and maximum connections default to `0`. |
| **Flag records “as processed” in groups of** | `0` | Zero keeps the IDs together. Set a positive group size to limit how many IDs the generated update handles at once. |
| **Disable transactions** | Cleared | Removes Velox's normal transaction handling when enabled. |
| **Read / write isolation** | Read Committed | UI choices are Read Committed, Repeatable Read and Read Uncommitted. PostgreSQL/provider interpretation must be verified rather than assumed from the label. |

The setup form hides SQL Server-specific authentication/driver/trust fields, the MySQL version field, and ADO/ODBC alias/provider fields.

After **Test** succeeds, verify the exact schemas, case-sensitive identifiers, query parameters, data types and writes through a [DB Definition](../../data-definitions/database-definitions.md). Run that test from the actual Velox service host and identity. Record any required provider parameters in operational configuration notes, then use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing them.
