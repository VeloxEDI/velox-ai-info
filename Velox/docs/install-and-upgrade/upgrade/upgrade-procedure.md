---
title: "Upgrade the Velox platform"
description: "Prepare a backup, update a Velox instance and check a known Flow before resuming processing."
sidebar_position: 30
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox upgrade procedure, services, database upgrade]
---

Follow the package instructions for your installed and target versions. Use the steps below to stop work, apply the update and verify that the instance can process a known input.

## Before you begin

- Complete [readiness and backup](readiness-and-backup.md).
- Obtain the database and ProgramData update steps for the selected release. For a VxData 1.20 to 1.21 upgrade, identify integrations that use retired SQL Server routines. Include the portal shipment-pricing action in Test if your team uses it. See [database compatibility](../install/configure-databases.md).
- Check whether the installed and target applications are 32-bit or 64-bit. Confirm that the required database drivers are available for the target.
- Work in the approved maintenance window with rollback access.

## Instances managed by Velox Manager

Instances that share an executable folder or a data folder upgrade together. Links can extend through another instance. For example, if Sales shares its data folder with Orders and Orders shares its executable folder with Dispatch, all three upgrade together.

Start the upgrade from any member. Check the list under **Upgrade linked instances** and plan one maintenance window for the whole list. Confirm the backup folder is available on every affected SQL Server.

Manager keeps one local backup folder per upgrade attempt under `%ProgramData%\VeloxManager\Backups`. It contains the previous installation records, copies of supplied files that Manager replaces and a verified `.bak` for each SQLite database that needs a schema change. SQL Server writes its backups to the server folder shown for approval. Keep your usual backups of customer files and databases.

If Test and Production share a Config or Data database, a staged Test upgrade would change live data. Choose **Approve Production only** to accept downtime and proceed without an isolated Test run for that instance. Each database change still needs approval and a verified backup. Test services remain stopped. Separate Test databases and Test binaries stay at their current versions. Pause if you need to arrange isolated testing first.

For instances with separate databases, use **Open Test Designer** for each connection key shown. Manager waits for you to approve Production for every instance before stopping the group's Production services. It then upgrades the Production databases, replaces the shared files once and restarts the linked services. If interrupted, resume the same release and review each approval again.

If Designer reports a database compatibility problem, choose **Yes** to open Velox Manager. For an older configuration, review the instance update. For a newer configuration, choose a compatible release. For a missing or unreadable database, check the instance connection settings. Services record the reason in their startup diagnostics.

1. In **Installed Instances**, select the intended instance and check for updates. If Manager reports **Update Manager first**, run the approved Manager installer, reopen Manager and check again.
2. Review the selected release and prepare the instance update. Where a database upgrade is required, confirm the instance, environment, versions and backup destination before approving that database. The SQL Server backup folder must exist on the server that performs the backup.
3. For a staged upgrade, work through Test first. Verify the upgraded configuration in Test Designer before approving Production. For an upgraded configuration, enable processing in that environment only after testing. Restart Test Windows services that the upgrade stopped when you are ready.
4. Inspect the instance and complete [post-upgrade validation](post-upgrade-validation-and-recovery.md). If the update stops, save diagnostics and check the recorded stage before resuming.

## Manually maintained installations

1. Disable or pause new triggers using the environment's approved method, then let in-flight work reach the recorded safe state.
2. Stop Velox API Service and Velox Service gracefully. Confirm the processes have exited before replacing files.
3. Apply the release’s approved database updates to the actual Config, Data and any separately required database roles. Confirm where the installation stores its `VX_LOG*` tables. Record the schema versions and script results before starting services.
4. Replace the installed binaries and required runtime dependencies with the approved package. Preserve environment-owned configuration rather than overwriting it with sample defaults.
5. Apply reviewed ProgramData assets selectively. Compare `Connections.json`, schemas, scripts, certificates, templates and custom assets before replacement.
6. Confirm service image paths, bitness, accounts and `-c`/`-n`/test parameters still match the intended environment.
7. Start Velox Service and review startup/synchronisation evidence. Start Velox API Service only after the core configuration is healthy.
8. Keep normal schedules, monitors or external traffic controlled until post-upgrade validation passes.

:::caution Do not copy sample configuration over an environment
Installed defaults illustrate structure; they are not a replacement for environment-owned `Connections.json`, credentials, certificates or configuration modules.
:::

If any database update, binary load or service synchronisation check fails, stop the sequence. Do not continue into routine processing to “see if it works”. Use the recorded rollback decision and [post-upgrade recovery](post-upgrade-validation-and-recovery.md).
