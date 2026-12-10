---
title: "Configure FTP output"
description: "Configure FTP or FTPS upload, passive/transfer behaviour, temporary names, indicator files and remote post-send movement."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [FTP output, FTPS, temporary filename, indicator file]
---

FTP output uploads a file registered by a Flow Outbound Transport step. Flow success records outbound work; Transport execution and receiver acceptance occur separately.

1. Enter the FTP host and upload path. Choose the transfer type the receiver expects.
2. If the receiver watches the folder, agree when it can start reading a file. Select a temporary filename or an indicator file if its process requires one.
3. Select this Transport in the Flow’s outbound step. Send one Test file and look for the final name at the receiver.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Runtime effect |
| --- | --- | --- |
| Host / port / path | Empty / `21` / empty | Remote FTP destination. Path is normalised before save. |
| SSL client type | No SSL | Plain FTP unless FTPS is explicitly selected and verified. |
| Transfer type | Binary | Binary or ASCII upload. |
| Use Passive FTP / Protect Data Channel / Use Clear Command Channel | Selected / selected / cleared | Passive FTP opens the data connection from the client. Protect Data Channel encrypts file transfers with FTPS. Clear Command Channel returns the command connection to plain text after login. |
| Control Timeout / Transfer Timeout | `15` / `0` | Seconds to wait for a control reply and for data transfer. |
| Use temporary file name | Cleared | Uploads under a temporary name, then renames the file to its final name. Prefer this when receivers watch the target directory. |
| Send indicator file | Cleared | Sends a separate completion/ready indicator. |
| Indicator filename | Empty | Tag-processed indicator name; make it unique and contract-approved. |
| Move after sending | Cleared | Moves the uploaded file into **Move To Folder Name**. The account needs permission to rename the remote file. |
| Move-to folder | Empty | Remote target for post-send movement. |
| **Authentication Type** | None or Basic | Choose Basic to log in to the server with **User Name** and **Password**. |
| **User Name / Password** | Empty | Enter a server account that can list and read source files for input, or upload and rename files for output. |

Check the final filename and any indicator file in the remote folder. If an upload times out, ask the receiver whether the file arrived before sending it again. See [Transport operations](../operate-transports.md).
