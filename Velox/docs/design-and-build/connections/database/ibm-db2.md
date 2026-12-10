---
title: "IBM DB2 Connection"
description: "Configure and verify the IBM DB2 connection method exposed by Velox Designer."
sidebar_position: 60
classification: public
status: approved
owner: Cam Hart
keywords: [IBM DB2, Db2, DB Connection, database provider]
---

Choose **IBM DB2** for an IBM Db2 database. Have the server name, database name and login ready. Check that the required provider is available on the service host.

<span id="exposed-settings"></span>

## Technical reference

| Property | Effect |
| --- | --- |
| Server Name / Database Name | Select the Db2 server and the database the Flow will open. |
| User Name / Password | Supply an account with access to the tables the Definition reads or writes. |
| Other parameters | Pass any additional settings required by the installed provider. |
| Disconnect after use / transactions | Use the [shared settings](index.md#advanced-settings) to control session reuse, transaction grouping and read or write isolation. |

## Deployment checks

1. Establish the supported Db2 server and client/provider combination for the environment.
2. Install the provider with the architecture required by each Velox process.
3. Create the DB Connection, select **IBM DB2**, and enter the reviewed endpoint and least-privilege identity.
4. Add only required, reviewed provider parameters.
5. Save and select **Test**.
6. Verify actual object access, query parameters, data types and writes through a [DB Definition](../../data-definitions/database-definitions.md) under the service identity.

After a provider, Db2 server or account change, read a known Test row through the same Definition used by the Flow. Use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing a shared Connection.
