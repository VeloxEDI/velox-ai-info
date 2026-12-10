---
title: "Troubleshoot data connections"
description: "Diagnose database, driver, folder and file-access failures"
sidebar_position: 90
slug: /operations/connection-troubleshooting
classification: public
status: approved
owner: Cam Hart
keywords:
  - "connection"
  - "driver"
  - "file-access"
---

First identify where the connection fails. Try it in Designer, then under the service account. A difference points you towards permissions, the driver or a path available only to your user.

## Database Connections

Check in order:

1. Exact Connection module/FID and test/production values, including unresolved tags/Variables.
2. Selected method (SQL Server, Oracle, MySQL, PostgreSQL, SQLite, IBM DB2, ADO or ODBC) and only that method's required provider/client/DSN options.
3. DNS/host/instance/port, database/service name and TLS/certificate policy.
4. Authentication mode, runtime account/credential access and least-privilege database permissions.
5. Matching client/provider architecture and installation on the Designer and service host.
6. Pool bounds, disconnect-after-use, transaction/isolation settings and exhaustion/long-query evidence.
7. A minimal approved read and, where required, transaction-safe write under the runtime identity.

Do not enable trust-certificate, disable transactions or expand permissions as an unreviewed diagnostic shortcut.

## File Connections

Resolve tags and confirm the effective main/input/output/audit/error/issue/duplicate/temp paths, pattern, filename and lifecycle settings. Under the runtime account, verify traverse/list/read/create/write/rename/delete only as required. Check path existence, share/DNS availability, disk space, file locks, long/safe naming, counter/unique naming and wait-for-completion behaviour.

Use a controlled test file and preserve timestamps/hash. A successful path browse from Designer does not prove a service on another host/account can access the same UNC or mapped-drive location.

<span id="escalation-evidence"></span>

## What to send to support

For a database problem, include the driver name, version and whether it is 32-bit or 64-bit. For a file problem, include the folder the service account tried to open. In either case, include the host, error code and result of the smallest operation that reproduces it. Remove passwords from connection strings.

<span id="recovery-boundary"></span>

## Resume work

See [database Connections](../design-and-build/connections/database/index.md), [file Connections](../design-and-build/connections/file/index.md) and [service troubleshooting](service-troubleshooting.md).
