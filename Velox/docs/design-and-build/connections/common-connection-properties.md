---
title: "Common Connection properties"
description: "Understand shared Velox module identity, environment, credential and runtime rules for Connections."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [Connection properties, credentials, module identity, testing]
---

Before editing a shared Connection, check its environment and open **Check Usage**. For its folder, revision and state, see [common module properties](../../administer-velox/modules-and-folders/common-module-properties.md).

## Technical reference

| What to check | Why it matters |
| --- | --- |
| Environment | Select Test or Production before saving. Confirm the actual database or folder for that environment. |
| Identity | A reference follows the module ID (FID). Renaming the Connection keeps the same ID. |
| Credentials | Use the type-specific encrypted password control where available; protect configuration/export access and never document plaintext. |
| Service access | A service uses its own Windows account. Use it to check the folder or database permissions. |
| Save/reload | After saving the connection, refresh the service that uses it and verify a Test operation with the saved settings. |
| Dependencies | Use **Check Usage** before changing shared paths, credentials, transactions or endpoint values. |
| Verification | Test connectivity, then run a controlled Definition/Flow and inspect output plus logs. |

DB Connections add database, authentication and transaction settings. File Connections add paths, masks, names and file-lifecycle fields. Do not apply a setting from one family to the other.
