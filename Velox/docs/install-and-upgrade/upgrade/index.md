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

Upgrade only with a release-specific runbook that identifies compatible starting versions, binary and ProgramData changes, database scripts and rollback boundaries. Services do not establish that every required database upgrade has run.

## Plan and prepare

1. Confirm the supported starting and target releases and review release notes.
2. Inventory executables, ProgramData assets, system connections, service identities, modules and external dependencies.
3. Take and test restorable database and required filesystem/configuration backups.
4. For a Manager-managed instance, use the approved release package and its matching database upgrader. For a manual deployment, obtain the version-matched database scripts and their required order.
5. Define downtime, verification, rollback decision point and owners.

## Upgrade

Open the [upgrade procedure](upgrade-procedure.md) for the method used by your installation. For a Manager-managed instance, review the selected instance and release in Manager. Database changes that need approval are presented individually. For a manually maintained installation, follow the ordered steps supplied with its release.

## Recovery

Do not copy old binaries over a database already upgraded unless the runbook explicitly supports it. If the recovery threshold is reached, stop services and restore the coordinated database, binary and filesystem/configuration set. Reconcile any external side effects produced after the backup point.

## Detailed upgrade path

1. [Prepare and back up](readiness-and-backup.md).
2. Follow the [controlled upgrade procedure](upgrade-procedure.md).
3. [Validate or recover](post-upgrade-validation-and-recovery.md).

## Related task

- [Promote configuration](../../promote-and-govern/promote-configuration.md)
