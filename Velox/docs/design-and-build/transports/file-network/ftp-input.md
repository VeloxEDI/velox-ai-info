---
title: "Configure FTP input"
description: "Configure FTP or FTPS polling, transfer mode, passive/data-channel protection and post-download handling."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [FTP input, FTPS, passive mode, after receiving]
---

FTP input downloads files from a remote directory into the runtime File Connection so a linked Flow can process them.

1. Enter the FTP host, port, login and remote path supplied by the partner.
2. Set the filename pattern on the File Connection. If the FTP server cannot apply that pattern, select **Use local file name pattern matching**.
3. Choose whether to leave, move or delete a file after download. For a move, enter the remote destination folder.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Runtime effect |
| --- | --- | --- |
| Host / port | Empty / `21` | FTP server endpoint. |
| SSL client type | No SSL | Plain FTP unless explicitly configured for FTPS. Select TLS mode/certificates and prove negotiation/peer identity. |
| Path | Empty | Remote folder where Velox lists and downloads files. |
| Transfer type | Binary | Binary or ASCII. Use Binary unless the interface specifically requires FTP text conversion. |
| Passive | Selected | Uses passive data connection. |
| Protect data port | Selected | FTPS data-channel protection. |
| Clear Command Channel (CCC) | Cleared | Clears FTPS control-channel protection after authentication. Enable only for a reviewed server/network requirement. |
| Control Timeout / Transfer Timeout | `15` / `0` | Seconds allowed for a control reply and for data transfer. |
| After receiving | Delete | Delete, leave or move remote source after successful download. |
| Move-to folder | Empty | Required remote destination when move is selected. |
| Use LIST command instead of NLST | Cleared | Requests a detailed listing. Select this if the server requires LIST to return the files. |
| Use local file name pattern matching | Cleared | By default the server receives the File Connection pattern. Select this to fetch the full listing and apply the pattern in Velox. |
| **Authentication Type** | None or Basic | Choose Basic to log in to the server with **User Name** and **Password**. |
| **User Name / Password** | Empty | Enter a server account that can list and read source files for input, or upload and rename files for output. |

Run a poll with one file that matches the pattern and one that does not. Check which file arrived and what remains on the server. A later Flow failure can occur after Velox has already removed the remote file. See [Transport operations](../operate-transports.md).
