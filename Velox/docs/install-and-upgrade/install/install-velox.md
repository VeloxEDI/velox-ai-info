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
3. Choose **Get Started**. For the default instance, choose a SQL Server or local SQLite files and confirm the **Windows Service User Account**. Manager suggests your full Windows sign-in name, such as `DOMAIN\user` or `COMPUTER\user`. Enter the account password if it requires one. If the default instance already exists, Manager opens **Installed Instances**. Choose **Install new instance** there to start another setup from the first step. Manager disables this option when the host reaches its licensed instance limit. You can still reopen an unfinished setup.
4. On **Ready to Install**, check the instance name, folders, [Production and Test databases](configure-databases.md), [services](configure-services.md) and release. Use **Back** to change them or **Install** to start. Manager shows progress and the installation results.
5. After installation, use **Manage instance → Inspect**. Check the instance and selected service state, then [verify an operation](verify-installation.md) before enabling live work.

**Quick Install** selects **Install Velox Service**, **Install API Service** and **Install MCP Service** by default. Change the selection on the Windows account page or on **Your instance** in the full editor. Keep at least one service selected. Quick Install generates credentials and separate self-signed TLS certificates for the selected listeners. All three hosts default to the Windows computer name. The generated certificates default to **Unlimited** (31 December 9999). Clients connecting over HTTPS must trust the relevant certificate.

MCP and both API environments default to **Bind IP** `127.0.0.1`. Only clients on the same computer can connect at that address. To accept connections on a network adapter, enter its local IP on the relevant page. Clearing **Bind IP** selects **All interfaces** for that listener. The **Host** is the name clients use. For the default local setup, include the computer name and `127.0.0.1` in a certificate you supply.

In the full editor, use **MCP Service** and **API Service** to configure each listener separately. TLS starts enabled on both pages. Select **Continue** to check the access token first, then the TLS certificate. If Manager asks you to create a token, name it and copy the secret before closing the dialog. Review the selected row and choose **Continue** again. If the certificate or private key is missing, choose **OK** to generate a pair or **Cancel** to supply your own. Choose **View Certificate Details** on **TLS certificate** to inspect the selected certificate. Choose **Continue** again when ready.

Manager names generated certificates after the host and service, for example `SERVER01_VeloxMCP.cer`, `SERVER01_VeloxAPIProd.cer` and `SERVER01_VeloxAPITest.cer`. It adds a number if a name is already in use. Under `C:\ProgramData\VeloxManager\Certificate`, look in `Public\<connection key>` for the certificate and `Private\<connection key>` for the key and PFX. Keep both private files secure.

The certificate covers the host, the Windows computer name if different, and the specified **Bind IP**. With **All interfaces**, Manager includes the current IPv4 and IPv6 addresses of active adapters, including loopback. If the machine gains another address, generate a new certificate before clients connect by that address.

In **API Service**, open **Production** or **Test** before changing that environment’s settings. Manager checks Production first, then Test. If both need a token and certificate, each of the four prompts takes a separate click of **Continue**. Choose **Continue** once more to reach review.

Manager checks each port on the selected interface. If you enter non-consecutive API ports, it searches upwards separately for each one. By default, it keeps the two API ports together and selects a separate free MCP port. For example, if port 8941 is busy and Production starts at 8940, Manager can select 8942 and 8943.

After installation, choose [Connect AI Client](../../technical-reference/velox-mcp.md#connect-to-the-intended-instance) to register Codex, open Claude’s HTTPS connector setup or enable a Secure MCP Tunnel for ChatGPT Web. You can also choose **Done** and connect later from the instance editor.

Check the selected ports on the review page. The services always use the saved ports. If a port becomes busy after review, review setup again before installing. For an installed instance, free the port or change the settings in Manager before restarting the service.

To pause an unfinished setup in the full editor, enter the instance name and connection key, then choose **Save draft**. Manager saves your edits, closes setup and selects the draft in **Installed Instances**. Open that draft to resume on the saved page, or choose **Overview → Continue setup for [instance name]**. Use the sidebar to revisit completed pages in any order. Returning to Ready refreshes the review with your edits.

Right-click an instance in **Installed Instances**. **Delete draft** removes only the saved setup for a new instance. For an installed or unfinished instance, choose **Delete** and review the listed changes. Choose **No** to cancel. After **Yes**, Windows may ask for administrator access.

Manager removes the program files it can identify when no other instance uses the folder. It keeps shared folders, databases and instance data. If Manager cannot identify the program folder, the confirmation says so. Services that Manager cannot verify may still be running after removal.

For an existing connection with missing program files, check the release, services and Windows account on **Ready to Install**. **Confirm Setup** installs the selected release and services using the existing connection key. Manager keeps your folder choices when you resume setup. If Windows services are already registered, they determine the executable folder. If their folders disagree, resolve the conflicting registrations before continuing. When the registered installation is already present, **Ready to complete setup** reviews settings only.

On **Your instance**, give the instance a **Display name** that describes the work it groups together. For example, an **EDI** instance could hold EDI configuration for all your customers. Hover over the information icon beside **Display name** for more examples. **More information on instances** opens the Velox pricing page.

Use separate Test and Production databases where possible. Sharing a Config or Data database means Test can change live data. Manager warns you and offers a [Production-only upgrade](../upgrade/upgrade-procedure.md) for that instance. Config and Data still need separate databases.

Choose a connection key that is unique across instances and databases on the host. Manager suggests a key from the display name. Once you edit the key yourself, changing the display name keeps your key. To resume suggestions, clear the key and edit the display name. A saved draft reserves its key, and capitalisation makes no difference. To resume a draft, open it from **Installed Instances**. To reuse a database, select its existing definition on **Databases**.

On **Your instance** in the full editor, use the **Executable folder** and **Data folder** dropdowns to choose folders used by existing installations. You can also type either path or use its **…** button to browse. Enter a **Connection Key** to fill in the default paths. The curved arrow beside each browse button resets that folder to the default for the current key. If the key is blank, the button prompts for it and keeps your chosen path.

Sharing either folder links the installations. Manager fills in the linked release channel and version and locks those choices. If the two folders belong to groups using different releases or channels, choose another folder or align the groups first. **Continue** shows one warning, even when both folders are shared. Choose **OK** to proceed or **Cancel** to stay on the page and change your selection.

Choose the databases and service account for the new instance and check its ports. A later [upgrade](../upgrade/upgrade-procedure.md) applies to every linked instance. Uninstalling one instance keeps the program files while another instance uses them.

If Setup reports a prerequisite failure, resolve the named dependency and rerun Setup. If Manager stops during deployment, keep the instance record and use **Inspect** and **Save diagnostics** to identify the stage that failed. Backups made by Setup cover the Manager program. Follow the database and instance recovery plan for changes to either of those.

## Earlier release packages

If your supplied release uses a manual deployment runbook, use its matching binaries, runtime libraries and shared data assets. Follow its database and service commissioning steps and use the same [installation checks](verify-installation.md).
