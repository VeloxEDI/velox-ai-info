---
title: "Configure Velox service accounts"
description: "Assign least-privilege Windows identities to Velox services"
sidebar_position: 30
slug: /installation/service-accounts
classification: public
status: approved
owner: Cam Hart
keywords: [service-account, permissions, windows-service]
---

Choose dedicated Windows accounts for Velox Service and Velox API Service. Give each account access to the databases, folders and network destinations its integrations actually use.

Manager sets Windows permissions on the relevant folders, including the folders that hold SQLite databases. Setup keeps broader folder permissions already in place. If several instances share the data folder, check which files inherit service account access. Arrange SQL Server access separately with your database administrator before starting services or changing their identity. Manager leaves existing SQL Server logins, users and permissions unchanged.

Use a separate deployment identity when the service account should not own a new SQL Server database. [SQL Server assigns ownership to the account that creates the database](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-database-transact-sql?view=sql-server-ver17).

## Prepare the identity

1. Create or obtain an approved service identity under organisational policy.
2. Grant **Log on as a service** through the normal policy mechanism.
3. Grant read/execute access to the installed binaries and only the required access to configured ProgramData, integration and network folders.
4. Grant only the required database roles and network/service access.
5. Store the password through the approved account-management process; do not place it in scripts or documentation.

## Update the stored password for a managed instance

If the Windows password changed for an existing named service account, open the instance in Manager. On **Maintenance**, choose **Save service logon password**. Manager verifies the credentials and the selected service registrations before updating the passwords stored by Windows. The account name and current running or stopped state are preserved. The new password takes effect at the next service logon. When ready, stop and start the affected service and verify its startup log.

Windows supplies the credentials for LocalSystem, LocalService and NetworkService. When using one of these built-in accounts, leave the password empty. Select a different account only when you intend to change the service identity.

## Assign and test

1. Stop the affected service during the change window.
2. Assign the identity through the approved Velox service setup workflow or Windows service management procedure.
3. Start the service and verify its Windows status and Velox logs.
4. Test database, file-share, certificate/private-key and endpoint access as that identity.
5. Run one controlled Flow or API check appropriate to the service.

If startup fails, restore the previous known-good identity when policy permits, retain the service/logon error and check password, logon right, filesystem, database and network access separately.

## Related tasks

- [Control Velox services](../../administer-velox/service-control/index.md)
- [Verify the installation](../install/verify-installation.md)
- [Review security boundaries](../../technical-reference/security-boundaries.md)
