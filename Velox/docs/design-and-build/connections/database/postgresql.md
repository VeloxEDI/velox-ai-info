---
title: "PostgreSQL Connection"
description: "Configure and verify a PostgreSQL database endpoint with Velox's common DB Connection settings."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [PostgreSQL, DB Connection, database endpoint, transaction isolation]
---

Choose **PostgreSQL**, enter the host, database and login, then test a query using the account that will run the Flow.

## Technical reference

| Setting | Default | Guidance |
| --- | --- | --- |
| **Server Name** | Empty | Reviewed PostgreSQL host or endpoint. |
| **Database Name** | Empty | Database selected for the connection. |
| **User Name** / **Password** | Empty | Least-privilege runtime identity. The saved DB password is encrypted but must still be protected. |
| **Other parameters** | Empty | Provider-specific values, including any approved port or TLS options required by the deployed component. Do not copy unreviewed connection strings. |
| **Disconnect after use** | Cleared | Closes after use when enabled. |
| **Flag records “as processed” in groups of** | `0` | Zero keeps the IDs together. Set a positive group size to limit how many IDs the generated update handles at once. |
| **Disable transactions** | Cleared | Removes Velox's normal transaction handling when enabled. |
| **Read / write isolation** | Read Committed | UI choices are Read Committed, Repeatable Read and Read Uncommitted. PostgreSQL/provider interpretation must be verified rather than assumed from the label. |

After **Test** succeeds, verify the exact schemas, case-sensitive identifiers, query parameters, data types and writes through a [DB Definition](../../data-definitions/database-definitions.md). Run that test from the actual Velox service host and identity. Record any required provider parameters in operational configuration notes, then use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing them.

See [shared DB Connection settings](index.md#advanced-settings) for transaction controls, record updates and MCP access.
