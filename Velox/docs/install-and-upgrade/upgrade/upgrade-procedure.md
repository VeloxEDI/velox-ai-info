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

In **Installed Instances**, **Check for updates** on the main instance only checks whether a newer release is available. When you see **Update available**, right-click the instance and choose how to proceed.

- **Update Prod and Test** opens the upgrade window for the version shown. You can review it and close the window without starting the update. The progress log lists added and updated files. It skips identical files and existing defaults that Manager leaves in place.
- **Try update on Test first** lets you keep Test on a newer release while Production stays on its current version. This option requires a completed installation with separate Test databases. Manager disables processing in the separate Test configuration. After testing, choose **Services → Enable** in Test when you are ready for automatic processing.

If you already have a separate Test instance, use **Check for updates** on its row to review a newer Test release or **Upgrade Production Instance** to promote the tested version.

Instances that share an executable folder or a data folder upgrade together. Links can extend through another instance. For example, if Sales shares its data folder with Orders and Orders shares its executable folder with Dispatch, all three upgrade together.

Start the upgrade from any member. Check the list under **Upgrade linked instances** and plan one maintenance window for the whole list. Check that each SQL Server service account can write to its own default backup folder.

Use **Try update on Test first** only for the linked instances you want to check. Choose **Upgrade Production Instance** on the Test row running the release you want for the entire group. **The selected row determines the release**, even if another Test row has a newer build. Review the target release, database changes and Test rows to be removed. One Production approval covers the group. Manager upgrades the other Test databases as needed without creating more Test rows.

If a database would need a downgrade or the selected release cannot upgrade it, Manager stops before changing the group. Choose a compatible tested release. If promotion is interrupted while another Test connection is rejoining, resume from the originally selected Test row.

For example, if you created both `Sales_Test` and `Orders_Test`, promoting either removes both separate rows. Open Test through **Sales** or **Orders** afterwards. Each instance keeps its own Test data, including changes made during testing. Test services use the parent executables and stay stopped until you start them. Only **Delete** restores the original Test backups.

Manager keeps one local backup folder per upgrade attempt under `%ProgramData%\VeloxManager\Backups`. It contains the previous installation records, copies of supplied files that Manager replaces and a verified `.bak` for each SQLite database that needs a schema change. Each SQL Server writes backups to its own default folder. Keep the original Test backups there until you promote or delete the Test instance. Keep your usual backups of customer files and databases.

If Test and Production share a Config or Data database, a staged Test upgrade would change live data. If the whole group follows this path, choose **Approve Production only**. This covers downtime and the listed Production changes. Manager verifies a backup before each schema change. Test services remain stopped. Separate Test databases and Test binaries stay at their current versions. Pause if you need to arrange isolated testing first.

For **Update Prod and Test** with separate databases, use **Open Test Designer** for each connection key shown. After checking all Test candidates, approve Production once for the entire group, including any instances that share databases. It then upgrades the Production databases, replaces the shared files once and restarts the linked services. If interrupted, resume the same release and review each approval again.

If Designer reports a database compatibility problem, choose **Yes** to open Velox Manager. For an older configuration, review the instance update. For a newer configuration, choose a compatible release. For a missing or unreadable database, check the instance connection settings. Services record the reason in their startup diagnostics.

1. For the standard upgrade, right-click the instance and choose **Update Prod and Test**. If Manager reports **Update Manager first**, run the approved Manager installer, reopen Manager and check again.
2. Review the release and databases. Choose **Update Now** for one instance or **Prepare linked instances** for a group. Manager verifies the selected release and downloads it if needed. Check the listed instances, database versions and backup destinations together. Manager asks once for Test if needed, then once for Production. Windows may request administrator access.
3. For a staged upgrade, verify the upgraded configuration in Test Designer before approving Production. During a full update or promotion, Manager stops the selected Production Windows services and starts them again after a successful upgrade. Your processing settings stay as you left them in both environments. Start Test Windows services manually when ready.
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
