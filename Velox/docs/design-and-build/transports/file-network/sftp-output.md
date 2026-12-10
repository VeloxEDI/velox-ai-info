---
title: "Configure SFTP output"
description: "Configure SFTP upload authentication, version, timeouts, temporary names, indicator files and post-send movement."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [SFTP output, SSH private key, temporary filename, indicator]
---

Use SFTP output to deliver a file to a remote folder over SSH. Confirm the destination directory and filename with the receiver before testing the upload.

1. Enter the SSH server, remote directory and login method. Supply the password or private key for the selected user.
2. Agree on the final filename with the receiver. If it needs a completion signal, configure the temporary filename or indicator it expects.
3. Choose this Transport in the outbound step and send a sample file to the Test directory.

## Technical reference

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time. See [Transport authentication](../authentication-tls-proxy-timeout-and-retry.md) for the login and security fields.

| Setting | Default | Runtime effect |
| --- | --- | --- |
| Host / port / path | Empty / `22` / empty | SSH/SFTP destination. |
| SFTP version | Auto | Negotiates an SFTP version; pin only after compatibility testing. |
| Authentication | Password | Password or private-key path. Protect key material and service-account access. |
| **Control Timeout / Transfer Timeout** | `15` / `0` | Designer saves these values. Changing them does not set a deadline on the SSH session or file transfer. |
| Use temporary file name | Cleared | Uploads under a temporary name, then renames the file to its final name. |
| Send indicator file / indicator name | Cleared / empty | Optional ready marker sent after the content; name may contain tags. |
| Move after sending / move-to folder | Cleared / empty | Optional remote movement after send. |
| **User Name** | Empty | Identifies the SSH account used to open the remote directory. |
| **Password / Private Key** | Depends on Authentication Type | Enter the password for a password login. For a key login, select the private key paired with the public key authorised by the server. |

Upload one sample. Look for the final name in the selected folder and for the indicator if enabled. If a transfer stops partway through, check for the temporary file and ask the receiver which file it processed before sending again. See [Transport operations](../operate-transports.md).

When you create an SSH key in the editor, the result lists the private key to select in Velox and the public key files to give the server administrator. Give the service account read access to the private key. The receiver needs only its public key.
