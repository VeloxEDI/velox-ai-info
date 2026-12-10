---
title: "Manage Velox modules"
description: "Create, edit, copy, archive, restore, delete and inspect module usage"
sidebar_position: 50
slug: /administration/module-lifecycle
classification: public
status: approved
owner: Cam Hart
keywords: [module, archive, usage]
---

Before you rename, archive, disable or delete a module, open **Check Usage** and identify the Flows and other modules that use it.

1. Confirm the configuration context and module identity.
2. Check usage and dependent modules.
3. Make and test changes in the test context. Copying creates a separate identity; renaming does not make a safe independent copy.
4. Save and retest every affected caller.
5. Archive unused modules before permanent deletion where the current module type supports it.
6. Restore and retest if an archive was premature. Delete only after backup, usage and retention checks pass.

Export the module and the modules it needs together. Keep the export where only the implementation team can read it. If a Flow fails after import, restore the previous settings and run that Flow again in Test.

- [Configuration templates](../../promote-and-govern/configuration-templates.md)
- [Maintenance tools](../../technical-reference/maintenance-tools.md)
