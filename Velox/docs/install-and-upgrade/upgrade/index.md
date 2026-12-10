---
title: "Upgrade Velox"
description: "Plan, perform, verify and recover a controlled Velox upgrade"
sidebar_position: 10
slug: /installation/upgrade-velox
classification: public
status: review-required
owner: Cam Hart
keywords: [upgrade, rollback, database]
---

Check that the upgrade package supports your installed version. Review its application, data-folder and database changes. Prepare a way to restore them together before stopping the services.

## Plan and prepare

1. Confirm the supported starting and target releases and review release notes.
2. Inventory executables, ProgramData assets, system connections, service identities, modules and external dependencies.
3. Take and test restorable database and required filesystem/configuration backups.
4. For a Manager-managed instance, use the approved release package and its matching database upgrader. For a manual deployment, obtain the version-matched database scripts and their required order.
5. Define downtime, verification, rollback decision point and owners.

## Upgrade

Open the [upgrade procedure](upgrade-procedure.md) for the method used by your installation. For a Manager-managed instance, review the selected instance and release in Manager. Database changes that need approval are presented individually. For a manually maintained installation, follow the ordered steps supplied with its release.

## Recovery

If you need to roll back after a database upgrade, stop the services and restore a matching set of binaries, databases and configuration files. Check which records or messages reached other systems after the restore point.

## Detailed upgrade path

1. [Prepare and back up](readiness-and-backup.md).
2. Follow the [controlled upgrade procedure](upgrade-procedure.md).
3. [Validate or recover](post-upgrade-validation-and-recovery.md).

## Related task

- [Promote configuration](../../promote-and-govern/promote-configuration.md)
