---
title: "Configure SFTP input"
description: "Configure SFTP polling with password or private-key authentication, version negotiation and post-download handling."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [SFTP input, SSH key, SFTP version, after receiving]
---

Use SFTP input to collect files from a remote folder over SSH. Confirm the remote file mask, local download location and the action Velox will take on the remote file after download.

1. Enter the SSH server, user name and remote directory. Select the login method and supply its password or private key.
2. Set the incoming filename pattern on the File Connection used by the Flow.
3. Choose what to do with the remote file after collection. For a move, grant the account access to both directories.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Runtime effect |
| --- | --- | --- |
| Host / port | Empty / `22` | SSH/SFTP endpoint. Verify server host identity in the deployed client path. |
| Remote path | Empty | Normalised remote source directory. |
| SFTP version | Auto | Negotiation preference; UI values include Auto and SFTP v1-v6. Pin only for a tested compatibility requirement. |
| Authentication | Password | Password or private key. Key files/password/reference must be available to the runtime service account. |
| **Control Timeout / Transfer Timeout** | `15` / `0` | Designer saves these values. Changing them does not set a deadline on the SSH session or file transfer. |
| After receiving | Delete | Delete, leave or move the remote file after download. |
| Move-to folder | Empty | Remote destination used by move-after-receive. |
| **User Name** | Empty | Identifies the SSH account used to open the remote directory. |
| **Password / Private Key** | Depends on Authentication Type | Enter the password for a password login. For a key login, select the private key paired with the public key authorised by the server. |

Collect one matching file in Test. Check its contents locally and check whether the remote file was moved, deleted or left in place. If the move failed, inspect both folders before polling again.

When you create an SSH key in the editor, the result lists the private key to select in Velox and the public key files to give the server administrator. Give the service account read access to the private key. The receiver needs only its public key.
