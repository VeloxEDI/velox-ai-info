---
title: "Install the Velox platform"
description: "Install Velox on Windows and check the files needed by Designer and the services."
sidebar_position: 10
slug: /installation/install-velox
classification: public
status: review-required
owner: Cam Hart
keywords: [install, programdata, windows]
---

Install Velox Manager with `VeloxSetup.exe`. Then open Manager to deploy the first instance. You can inspect the instance in Manager after deployment.

## Before you begin

Check the [prerequisites](../plan/prerequisites.md). Have the approved installer, Windows administrator access, the intended instance name and data folder, and the database and service account details for the environment. For an existing instance, use [Upgrade Velox](../upgrade/index.md).

## Install and check the first instance

### Install with an AI agent

Use this option when your approved Manager release includes an `installation` section in its signed release manifest. Give your agent the approved installer location and copy this prompt:

```text
Install Velox on my computer using https://docs.veloxedi.com/docs/installation/install-velox. Ask me for the choices you need. If you cannot run commands on that computer, give me the Velox answer file to open in Setup.
```

On a connected Windows PC the agent can run Setup silently, read the questions from Manager and show you the resolved installation plan. In a browser-only chat, the agent can read the questions from the supplied release manifest and give you a JSON answer file.

1. Run the signed VeloxSetup installer on the target computer and choose **Install**. On the second page, choose **Copy AI Prompt** and paste the prompt into your AI chat.
2. Save the answer file from your agent. Choose **Select answer file...**, check the path under **Selected Answer File**, then choose **Auto Install**.
3. When Setup finishes, choose **OK**. Review the instance name, release, service account, folders and database targets in Manager.

If Setup shows **This version is already installed**, **Install** is disabled. Choose **Open Velox Manager** to continue manually. To use an answer file with that Manager, run the following in PowerShell on the target computer, replacing the example path with your saved file.

```powershell
& "$env:ProgramFiles\VeloxManager\VeloxManager.exe" install import --answers "C:\Downloads\velox-answers.json"
```

For example, these answers request a new SQLite instance with Free activation and Windows-managed service credentials. Use the account and storage choices appropriate for your installation.

```json
{
  "schemaVersion": 1,
  "instanceName": "Orders",
  "account": "free",
  "provider": "sqlite",
  "serviceAccount": "NT AUTHORITY\\LocalService"
}
```

Choose `register` or `login` for a Velox Central account. Enter your password directly in the Velox dialog. Enter service or SQL passwords in the Windows credential prompt when requested. Keep the answer file free of passwords and tokens. Windows may ask you to approve installation as an administrator under the same Windows account that reviewed the plan.

Once Manager reports installation complete, open **Manage instance → Inspect** to check the instance. If installation stops after creating a record, the saved instance in Manager has the recovery details. Registering a local AI client is an additional choice and can be completed later.

### Install through Manager

1. Run the approved installer and check the Manager version. Choose **Install**, leave **Selected Answer File** empty and choose **Manual Install**. When Setup finishes, choose **OK**. If Setup shows **This version is already installed** on the first page, you can open Manager directly with **Open Velox Manager**.
2. Open Manager, sign in or select **Use Free**, then check the host activation on **License**.
3. Choose **Get Started**. For the default instance, choose a SQL Server or local SQLite files and confirm the Windows service account. Enter the account password if it requires one. If the default instance already exists, Manager opens **Installed Instances**. Choose **Install new instance** there to start another setup from the first step.
4. On **Ready to Install**, check the instance name, folders, [Production and Test databases](configure-databases.md), [services](configure-services.md) and release. Use **Back** to change them or **Install** to start. Manager shows progress and the installation results.
5. After installation, use **Manage instance → Inspect**. Check the instance and selected service state, then [verify an operation](verify-installation.md) before enabling live work.

If Setup reports a prerequisite failure, resolve the named dependency and rerun Setup. If Manager stops during deployment, keep the instance record and use **Inspect** and **Save diagnostics** to identify the stage that failed. Backups made by Setup cover the Manager program. Follow the database and instance recovery plan for changes to either of those.

## Earlier release packages

If your supplied release uses a manual deployment runbook, use its matching binaries, runtime libraries and shared data assets. Follow its database and service commissioning steps and use the same [installation checks](verify-installation.md).
