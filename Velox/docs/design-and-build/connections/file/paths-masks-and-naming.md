---
title: "File Connection paths, masks and naming"
description: "Configure File Connection folders, input masks and safe output names."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [File Connection, file mask, filename, DEFAULTDIR]
---

Enter the folder and filename pattern on the File Connection. Before enabling a monitor, put one matching file and one non-matching file in the Test folder and check which file Velox selects.

<span id="configuration-options"></span>

## Technical reference

| UI purpose / property | Type/default | Runtime effect and conditions |
| --- | --- | --- |
| **File Name** | tag-capable string / empty | Output naming template; supports runtime/data tags plus `<FILENO>` and `<COUNTER>` |
| **File Search Pattern** | tag-capable pattern / `*` | Selects inbound files and can contribute to Transport output naming |
| **File Directory** | path / `<DEFAULTDIR>\` | Base folder for reading and writing files. Velox also uses it to suggest the processing subfolders. |
| **Enable persistant `<counter>` tag** | Boolean / `false` | Keeps the filename counter in the database between runs and service restarts. When clear, the counter advances in memory and can start over. |
| **Make the filename unique if it already exists** | Boolean / `true` | Generates a unique destination rather than overwriting an existing file |
| **Replace any invalid filename characters with a dash** | Boolean / `true` | Replaces invalid characters in the resulting filename with a dash. |
| **Inbound Transport file naming** | Use incoming file name | Keep the sender’s name, append an ID to it, or rename the file using **File Name**. Choose the ID option when different inputs can share a name. |

`<DEFAULTDIR>` resolves through General Setup **Default file path**. Validate the processed absolute path under the runtime account. Tags can produce different names for different records/runs; test collisions, invalid characters and empty values.

## Configure and test

1. Create/open a File Connection and choose a descriptive name.
2. Set the main folder and narrowest safe input pattern.
3. Configure output naming and keep safe/unique naming enabled unless a reviewed overwrite contract requires otherwise.
4. Save, create the required folders and test read/create/move access as Velox Service.
5. Run a controlled File Definition/Flow and inspect the actual processed path plus file log events.

Continue with [post-processing behaviour](read-write-and-post-processing.md) and [locking/failure](locking-retries-and-failure.md).

## Additional AI Info

When investigating a missing file, record the processed folder, filename or mask and the account performing the lookup. Check the actual name for the affected run. A file visible to the Designer user can still be inaccessible to the service.
