---
title: "Install the Velox platform"
description: "Deploy approved Velox binaries and shared assets on Windows"
sidebar_position: 10
slug: /installation/install-velox
classification: public
status: review-required
owner: Cam Hart
keywords: [install, programdata, windows]
---

Use this procedure when your approved release includes `VeloxSetup.exe`. Setup installs Velox Manager on the Windows host. The first instance becomes available after you deploy it in Manager.

## Before you begin

Check the [prerequisites](../plan/prerequisites.md). Have the approved installer, Windows administrator access, the intended instance name and data folder, and the database and service account details for the environment. For an existing instance, use [Upgrade Velox](../upgrade/index.md).

## Install and check the first instance

1. Run the approved installer. Check the Manager version on the Ready page. If Setup shows **This version is already installed**, choose **Open Velox Manager**.
2. Open Manager, sign in or select **Use Free**, then check the host activation on **License**.
3. Choose **Get Started**. For the default instance, choose a SQL Server or local SQLite files and confirm the Windows service account. Enter the account password if it requires one. If the default instance already exists, Manager opens **Installed Instances**. Choose **Install new instance** there to start another setup from the first step.
4. On **Ready to Install**, check the instance name, folders, [Production and Test databases](configure-databases.md), [services](configure-services.md) and release. Use **Back** to change them or **Install** to start. Manager shows progress and the installation results.
5. After installation, use **Manage instance → Inspect**. Check the instance and selected service state, then [verify an operation](verify-installation.md) before enabling live work.

If Setup reports a prerequisite failure, resolve the named dependency and rerun Setup. If Manager stops during deployment, keep the instance record and use **Inspect** and **Save diagnostics** to identify the stage that failed. Backups made by Setup cover the Manager program. Follow the database and instance recovery plan for changes to either of those.

## Earlier release packages

If your supplied release uses a manual deployment runbook, use its matching binaries, runtime libraries and shared data assets. Follow its database and service commissioning steps and use the same [installation checks](verify-installation.md).
