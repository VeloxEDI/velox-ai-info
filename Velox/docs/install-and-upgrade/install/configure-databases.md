---
title: "Configure Velox databases"
description: "Commission approved VxConfig, logging and VxData database connections"
sidebar_position: 20
slug: /installation/configure-databases
classification: public
status: review-required
owner: Cam Hart
keywords: [database, vxconfig, vxdata]
---

Velox uses system connection roles for configuration, logging and data. Current deployments can share some roles, but do not assume that a selectable separation is fully implemented or required. Use the release-specific database runbook.

## Instances deployed with Velox Manager

In the instance editor, open **Databases**. Check the Config and Data assignments separately for Production and Test. Config holds Velox definitions. Data holds business records. Test SQL Server access with the intended credentials. For SQLite, select a database key to use its shared file. The database editor shows the full path. For example, `Orders_Test` opens `%ProgramData%\VeloxManager\Data\Orders_Test\Orders_Test.sqlite` from every instance on this machine. For a Config database, `Config\` in the same folder contains its local configuration files.

When you rename a database key in Manager, it updates the assignments and saved deployment profiles for each instance that uses it. Reopen any instance editor that was open during the rename before running **Apply settings / repair** or **Update**. For SQLite, close the applications and services using the database before renaming it.

Manager uses the database upgrade tool supplied with the selected instance release. It creates the standard VxData business tables on SQL Server or SQLite. When adopting an existing SQLite Data file, review the backup and check that your custom tables and rows remain available. Use the `x_` prefix for custom names, such as the `x_DeliveryZone` table or `x_ExternalReference` field.

Check the release’s target VxData version before choosing a provider for an existing integration. VxData 1.21 removes several SQL Server routines supplied with 1.20, including `GetShipmentPrice`. The current VxData portal shipment-pricing action calls that procedure. If you use it, verify a compatible pricing solution in Test before upgrading Production.

### Provision a new configuration or reuse an existing one

For a fresh Config role, select an empty target. Manager’s release helper can recognise an already-current Velox configuration. An older configuration needs the update workflow. If Manager cannot read a Velox version from an occupied database, check its path or database name before proceeding. An unreadable version does not identify a fresh database. Check Production and Test separately.

## Before a manual database deployment

Obtain approved, version-matched VxConfig and VxData creation or upgrade scripts, database names, authentication method, encryption requirements and separate least-privilege runtime credentials. Take restorable backups before changing an existing database.

## Configure using a release runbook

1. Have a database administrator create or upgrade each database with the approved scripts in their documented order.
2. Review every script target before execution; never run a fresh-build master against an existing database.
3. Verify the resulting schema/version using the release runbook.
4. Create runtime logins and grant only the required database rights.
5. In the Velox system connection configuration, define named database entries and assign the required `Config`, `Log` and `Data` roles for production and test contexts.
6. Test each connection from Designer, then repeat under the service identity where Windows authentication is used.
7. Record database versions and validation results without recording passwords.

## Recovery

If a schema step or connection test fails, stop services and do not continue with later scripts. Preserve the error and executed-script list. Restore the pre-change database or follow the database runbook's forward-fix procedure; do not improvise manual schema edits.

## Next steps

- [Configure service accounts](../plan/service-accounts.md)
- [Verify the installation](verify-installation.md)
