---
title: "Velox installation prerequisites"
description: "Confirm release support, Windows, database, driver and access prerequisites"
sidebar_position: 10
slug: /installation/prerequisites
classification: public
status: approved
owner: Cam Hart
keywords: [prerequisites, windows, database]
---

Before scheduling installation, check that the release supports your Windows version, database and driver. Match the driver architecture to the Velox process that will use it.

## SQL Server version

The default minimum for new Velox releases is SQL Server 2017. Check the requirements for your specific release. If it requires a newer SQL Server engine, updating the OLE DB driver alone will not resolve the version error. Check each Production and Test database server before installing.

## Go/no-go checklist

| Area | Required evidence |
| --- | --- |
| Release | Approved Velox release, matching architecture and trusted package source/checksum |
| Windows | Supported Windows edition/version, available disk space and restart/change window |
| Database | Supported database product/version, approved VxConfig/VxData lifecycle and backup/restore access |
| Drivers | Required provider/client installed with architecture matching the Velox executable |
| Identity | Named interactive administrator and dedicated service identities with approved rights |
| Network | DNS, ports, proxy/firewall and TLS/certificate requirements agreed for every dependency |
| Filesystem | Application and shared-data locations, backup scope and service-account access agreed |
| Recovery | Tested backups or snapshots and a decision point for rollback |

If your Windows, database or driver version is missing from the support information, confirm it with Velox Support before installing.

## Related tasks

- [Install the Velox platform](../install/install-velox.md)
- [Configure service accounts](service-accounts.md)
- [Configure databases](../install/configure-databases.md)
