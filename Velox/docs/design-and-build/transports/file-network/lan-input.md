---
title: "Configure LAN input"
description: "Configure local or UNC folder input, service-account permissions, waiting and source-file handling."
sidebar_position: 60
classification: public
status: approved
owner: Cam Hart
keywords: [LAN input, UNC path, network share, after receiving]
---

Use LAN input to collect files from a local folder or Windows share. The linked Flow’s File Connection determines which filenames to collect and where to put them.

1. Enter the source **UNC Path**. For a network share, use a path the Velox Service account can reach.
2. Choose **After Receiving** before starting the first poll. **Delete** moves the source out of the watched folder during collection. Choose **Leave** if the producer needs the original.
3. Put one matching file in a Test source folder. Check the downloaded file, its download event and the source folder. With **Leave**, check what the next poll does with the same file.

## Technical reference

| Property | Effect |
| --- | --- |
| Description / Active | Name the Transport so you can select it in a Flow. Enable it when it is ready to collect files. |
| Folder / Notes | Choose the location in Designer and record how to identify the source share. |
| UNC Path | Folder to read on the service host or network. Velox resolves runtime tags and `<DEFAULTDIR>` in this path. |
| After Receiving | Delete moves the source file during collection. Leave copies it and keeps the source available for a later poll. |
| Wait for … seconds before processing the file | Delays each file by this many seconds before Velox checks its lock and tries to collect it. The default is 0. Increase it when the producer needs time to finish writing. |

If collection fails, check the service account’s read access. **Delete** also requires permission to move the source. See [File Connection locking](../../connections/file/locking-retries-and-failure.md).
