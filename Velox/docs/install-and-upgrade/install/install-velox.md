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

Choose your primary purpose for installing Velox when prompted. Select **Personal**, **Education**, **Business**, **Enterprise**, **Trial** or **Demo**. Your answer will help your AI install and use Velox with you. It does not select a licence.

To change your answer, open **Overview**. Select the pencil beside **Installation purpose**. Select a purpose and choose **Continue**. **Close** keeps the new selection as a draft. The previous answer stays in use until you choose **Continue**.

The change applies to new and existing instances, including imported instances. To see the saved purpose for an instance, open **MCP Service → Advanced**. Manager uses the new purpose immediately for **Install with AI** and **Ask AI for help**.

### Install with an AI agent

Use this option when your approved Manager release includes an `installation` section in its signed release manifest. Give your agent the approved installer location and copy this prompt:

```text
Install Velox on my Windows PC using https://docs.veloxedi.com/docs/installation/install-velox. Ask only for missing setup choices, including how I plan to use Velox. Follow the guidance for that purpose. If you cannot run commands on this PC, give me a Velox answer file to open in Setup. Use Simplified Technical English.
```

On a connected Windows PC the agent can run Setup silently, read the questions from Manager and show you the resolved installation plan. In a browser-only chat, the agent can read the questions from the supplied release manifest and give you a JSON answer file.

For `installationReason`, the agent should use the answer you gave in the prompt or the one Manager has saved for your Windows account. Otherwise it should ask “What is your primary purpose for installing Velox?” and wait for your choice. Check the purpose in the plan before approving it.

#### Guidance for the AI agent

Use **Simplified Technical English** for all users. Use the selected purpose to guide installation and later help.

| Purpose | How to give advice |
| --- | --- |
| Personal | Recommend the best option. |
| Education | Recommend the best option. Explain all options. |
| Business | Recommend the best option. It can also be the easiest. Give the easiest alternative to use. Explain all options. |
| Enterprise | Recommend the best option for a large organisation. Give the best alternative the user can use now, before they need help from IT. Explain all options. Assume colleagues can help. Say when to involve IT. |
| Trial or Demo | Use the Enterprise guidance. Keep the selected purpose. |

#### Use the answer file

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
  "installationReason": "Trial",
  "instanceName": "Orders",
  "account": "free",
  "provider": "sqlite",
  "serviceAccount": "NT AUTHORITY\\LocalService"
}
```

Choose `register` or `login` for a Velox Central account. Enter your password directly in the Velox dialog. Enter service or SQL passwords in the Windows credential prompt when requested. Keep the answer file free of passwords and tokens. Windows may ask you to approve installation as an administrator under the same Windows account that reviewed the plan.

Once Manager reports installation complete, open **Manage instance → Inspect** to check the instance. If installation stops after creating a record, the saved instance in Manager has the recovery details. Registering a local AI client is an additional choice and can be completed later.

### Install through Manager

The first time you choose **Get Started**, **Quick Deploy**, **Install new instance** or set up a database, Manager opens **Installation Purpose**. Select one purpose and choose **Continue**. **Close** keeps your selection as a draft. You can change it when you return. Only **Continue** accepts the answer and opens setup.

Manager remembers your accepted answer for your Windows account and includes it when you choose **Install with AI** on **Overview** or **Ask AI for help** in the instance editor. You can use **License**, **Service Users** and your account options without answering.

**Install with AI** directs your AI to the installation guide. For help with a specific step, choose **Ask AI for help** in the instance editor. The prompt describes the current page and points to the [Velox documentation](https://docs.veloxedi.com/) and [Velox AI resources](https://github.com/VeloxEDI/velox-ai-info). Hold **Shift** when you click either button to preview or copy the prompt.

**Install with AI** appears with **Get Started** or **Continue setup**. If you have no AI preference, Manager preselects **OpenAI ChatGPT (online)**. Review the prompt before choosing **Open AI** because online services may send it immediately. Hold **Shift** while clicking **Install with AI** to review the prompt or change a saved choice.

1. Run the approved installer and check the Manager version. Choose **Install**, leave **Selected Answer File** empty and choose **Manual Install**. When Setup finishes, choose **OK**. If Setup shows **This version is already installed** on the first page, you can open Manager directly with **Open Velox Manager**.
2. Open Manager, sign in or select **Use Free**, then check the host activation on **License**.
3. Choose **Get Started**. For the default instance, choose a SQL Server or local SQLite files and confirm the **Windows Service User Account**. Manager suggests your full Windows sign-in name, such as `DOMAIN\user` or `COMPUTER\user`. Enter the account password if it requires one. If the default instance already exists, Manager opens **Installed Instances**. Choose **Install new instance** there to start another setup from the first step. Manager disables this option when the host reaches its licensed instance limit. You can still reopen an unfinished setup.
4. On **Ready to Install**, check the instance name, folders, [Production and Test databases](configure-databases.md), [services](configure-services.md) and release. **Create a Velox Designer desktop shortcut for all users** is selected by default. Clear it to skip the shortcut. Use **Back** to change settings or **Install** to start. Manager shows progress and the installation results.

   In Velox Designer, you can inspect and edit the configuration manually and review logs, including what AI configured or processed.

   Check the Config and Data databases marked **To be created** or **create if missing** before confirming. Manager creates these without asking again. It brings new and empty databases up to the selected release and checks the final versions. If another database is missing, check its connection in **Databases** before retrying.

   If an existing Config or Data database needs upgrading, check the names, locations and versions in **Confirm Database Upgrade**. One approval covers both roles. If separate Test and Production environments both need upgrades, Manager asks for Test approval first and Production approval after Test succeeds. If they share a managed database, Manager asks only for Production approval. Choosing **Yes** for Production also approves the downtime.

   Manager backs up the existing populated Config and Data databases listed in the approval and verifies all the backups before changing either schema. This includes a database already at the required version when its partner needs upgrading. SQL Server uses its default backup folder. If verification fails, check the SQL Server service account’s access to that folder and the available disk space. Manager leaves databases marked **Other** untouched.

5. After installation, use **Manage instance → Inspect**. Check the instance and selected service state, then [verify an operation](verify-installation.md) before enabling live work.

During installation, **Ask AI for help** is disabled. To request a stop, choose **Cancel**, confirm with **Yes** and wait for the result. Choose **No** to keep installing. The installer can finish the current step and keeps completed changes. If installation is already finishing, it may complete before it can stop. After success, failure or cancellation, you can choose **Ask AI for help** or **Done**.

If installation fails or is cancelled, choose **Back** to return to **Review and install**. Check the plan before continuing. Going back keeps completed changes and leaves the next action up to you. If you close the editor, reopen the saved instance in **Installed Instances**.

**Quick Install** selects **Install Velox Service**, **Install API Service** and **Install MCP Service** by default. Change the selection on the Windows account page or on **Your instance** in the full editor. To install the matching Test service, tick **Include Test Services** beside the runtime or API service. Both Test boxes start clear. Clear all three main choices to use Velox manually in Designer. See [Configure Velox services](configure-services.md) for service account changes and the MCP confirmation options. Quick Install generates credentials and separate self-signed TLS certificates for the selected listeners. All three hosts default to the Windows computer name. The generated certificates default to **Unlimited** (31 December 9999). Clients connecting over HTTPS must trust the relevant certificate.

MCP and both API environments default to **Bind IP** `127.0.0.1`. Only clients on the same computer can connect at that address. To accept connections on a network adapter, enter its local IP on the relevant page. Clearing **Bind IP** selects **All interfaces** for that listener. The **Host** is the name clients use. For the default local setup, include the computer name and `127.0.0.1` in a certificate you supply.

In the full editor, use **MCP Service** and **API Service** to configure each listener separately. TLS starts enabled on both pages. Select **Continue** to check the access token first, then the TLS certificate. If Manager asks you to create a token, name it and copy the secret before closing the dialog. Review the selected row and choose **Continue** again. If the certificate or private key is missing, choose **OK** to generate a pair or **Cancel** to supply your own. Choose **View Certificate Details** on **TLS certificate** to inspect the selected certificate. Choose **Continue** again when ready.

Manager uses the host, service and instance connection key for the default certificate name. For example, the Test API certificate for the `Warehouse` instance on `SERVER01` is `SERVER01_VeloxAPITest_Warehouse.cer`. **Continue**, **Quick Install** and **Generate** reuse a valid matching certificate and private key. To create a separate pair, enter another name in **Generate**.

Use **…** beside the certificate or private key to browse the instance folders under `C:\ProgramData\VeloxManager\Certificate`. The certificate picker opens `Public\<connection key>` and the private key picker opens `Private\<connection key>`. Keep the private folder secure. Manager saves a protected copy of the password for new default keys on this computer. If Manager cannot recover the password, enter the original private key password or generate a new pair with a different name.

The certificate covers the host, the Windows computer name if different, and the specified **Bind IP**. With **All interfaces**, Manager includes the current IPv4 and IPv6 addresses of active adapters, including loopback. If the machine gains another address, generate a new certificate before clients connect by that address.

In **API Service**, open **Production** or **Test** before changing that environment’s settings. Manager checks Production first, then Test. If both need a token and certificate, each of the four prompts takes a separate click of **Continue**. Choose **Continue** once more to reach review.

Manager checks each port on the selected interface. If you enter non-consecutive API ports, it searches upwards separately for each one. By default, it keeps the two API ports together and selects a separate free MCP port. For example, if port 8941 is busy and Production starts at 8940, Manager can select 8942 and 8943.

After installation, choose [Connect AI Client](../../technical-reference/velox-mcp.md#connect-to-the-intended-instance) to register Codex, open Claude’s HTTPS connector setup or enable a Secure MCP Tunnel for ChatGPT Web. You can also choose **Done** and connect later from the instance editor.

Check the selected ports on the review page. The services always use the saved ports. If a port becomes busy after review, review setup again before installing. For an installed instance, free the port or change the settings in Manager before restarting the service.

To pause an unfinished setup in the full editor, enter the instance name and connection key, then choose **Save draft**. Manager saves your edits, closes setup and selects the draft in **Installed Instances**. Open that draft to resume on the saved page, or choose **Overview → Continue setup for [instance name]**. Use the sidebar to revisit completed pages in any order. Returning to Ready refreshes the review with your edits.

Right-click an instance in **Installed Instances**. **Delete draft** removes only the saved setup for a new instance. For an installed or unfinished instance, choose **Delete** and review the listed changes. Choose **No** to cancel. After **Yes**, Windows may ask for administrator access.

Manager removes the program files it can identify when no other instance uses the folder. It keeps shared folders, databases and instance data. If Manager cannot identify the program folder, the confirmation says so. Services that Manager cannot verify may still be running after removal.

For an existing connection with missing program files, check the release, services and Windows account on **Ready to Install**. **Confirm Setup** installs the selected release and services using the existing connection key. Manager keeps your folder choices when you resume setup. If Windows services are already registered, they determine the executable folder. If their folders disagree, resolve the conflicting registrations before continuing. When the program files are already present, **Ready to complete setup** lists the settings and any services Manager will install, remove or change. Confirming applies those choices and keeps the existing program files.

On **Your instance**, give the instance a **Display name** that describes the work it groups together. For example, an **EDI** instance could hold EDI configuration for all your customers. Hover over the information icon beside **Display name** for more examples. **More information on instances** opens the Velox pricing page.

Use separate Test and Production databases where possible. Sharing a Config or Data database means Test can change live data. Manager warns you and offers a [Production-only upgrade](../upgrade/upgrade-procedure.md) for that instance. Config and Data still need separate databases.

Choose a connection key that is unique across instances and databases on the host. Manager suggests a key from the display name. Once you edit the key yourself, changing the display name keeps your key. To resume suggestions, clear the key and edit the display name. A saved draft reserves its key, and capitalisation makes no difference. To resume a draft, open it from **Installed Instances**. To reuse a database, select its existing definition on **Databases**.

On **Your instance** in the full editor, use the **Executable folder** and **Data folder** dropdowns to choose folders used by existing installations. You can also type either path or use its **…** button to browse. Enter a **Connection Key** to fill in the default paths. The curved arrow beside each browse button resets that folder to the default for the current key. If the key is blank, the button prompts for it and keeps your chosen path.

Sharing either folder links the installations. Manager fills in the linked release channel and version and locks those choices. If the two folders belong to groups using different releases or channels, choose another folder or align the groups first. **Continue** shows one warning, even when both folders are shared. Choose **OK** to proceed or **Cancel** to stay on the page and change your selection.

Choose the databases and service account for the new instance and check its ports. A later [upgrade](../upgrade/upgrade-procedure.md) applies to every linked instance. Uninstalling one instance keeps the program files while another instance uses them.

If Setup reports a prerequisite failure, resolve the named dependency and rerun Setup. If Manager stops during deployment, keep the instance record and use **Inspect** and **Save diagnostics** to identify the stage that failed. Backups made by Setup cover the Manager program. Follow the database and instance recovery plan for changes to either of those.

## Earlier release packages

If your supplied release uses a manual deployment runbook, use its matching binaries, runtime libraries and shared data assets. Follow its database and service commissioning steps and use the same [installation checks](verify-installation.md).
