---
title: "ADO Connection"
description: "Configure an ADO provider and SQL compatibility controls in a Velox DB Connection."
sidebar_position: 70
classification: public
status: approved
owner: Cam Hart
keywords: [ADO, provider, DB Connection, SQL compatibility, Use CCE]
---

Choose **ADO** to connect through an OLE DB provider. Install the provider on each computer that will open the connection. Match it to the architecture of the Velox process.

<span id="ado-fields"></span>

## Technical reference

| Setting | Default | Effect |
| --- | --- | --- |
| **ADO Provider** | Empty | Select **List ADO Providers** to see providers visible to the current process, or enter the provider name. |
| **Server Name** / **Database Name** | Empty | Endpoint values passed through the selected provider where applicable. |
| **User Name** / **Password** | Empty | Explicit provider credentials where required. The Velox DB Connection password is encrypted but sensitive. |
| **Use AS alias** | Cleared | Allows `AS` in relevant aliases when supported. |
| **Force alias** | Cleared | Forces alias use in generated statements where the database component applies it. |
| **Use single backquote** | Cleared | Enables backquote-style identifier quoting. Do not enable unless the target dialect requires it. |
| **Use Client Cursor Engine (CCE)** | Selected | Controls use of the ADO client cursor engine. Test reads and updates through the chosen provider before changing it. |
| **Other parameters** | Empty | Additional provider parameters. Do not include secrets in documentation or diagnostic output. |

## Configure safely

1. Confirm the provider product, bitness and installation on every Designer/service host.
2. Create a DB Connection, select **ADO**, then select **List ADO Providers** or enter the provider name.
3. Enter the endpoint and credentials required by that provider.
4. Leave SQL compatibility/quoting controls at their defaults unless a representative query proves a change is needed.
5. Save, run **Test**, and then test a [DB Definition](../../data-definitions/database-definitions.md) under the runtime identity.

Provider discovery is machine-specific. A provider found in Designer may be absent from a service host or registered only for a different architecture. A connection test also does not validate SQL dialect, parameter binding, transaction semantics or writes. Record the full provider dependency outside the password and include it in deployment validation.

See [shared DB Connection settings](index.md#advanced-settings) for transaction controls, record updates and MCP access.
