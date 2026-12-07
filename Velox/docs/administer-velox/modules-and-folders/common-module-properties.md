---
title: "Common module properties"
description: "Understand identity, folder, revision, state and notes shared by Velox modules."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [module properties, active, revision, folder, notes]
---

Use these properties to identify a module, find its folder and decide which revision to edit or promote.

| Property | Initial/allowed state | Effect and safe-use guidance |
| --- | --- | --- |
| Module name | Type-specific new name, such as `New Map` | User-visible identity. Use a stable, descriptive name; changing it does not create an independent object. |
| Folder | Unassigned or one Folder | Groups the module in Designer. Use **Show in tree** for the saved location. See [Move a saved module](folders-naming-and-organisation.md#move-a-saved-module). |
| FID | Assigned GUID identity | Relations use identity, not only name. Do not hand-edit or reuse it. |
| Version / Velox version | Assigned from the running product/schema | Used by load/upgrade logic. Do not treat it as a user release note. |
| Production/Test revision | A new module starts at Production revision `1` and Test revision `0` | Check the selected environment and revision before saving or promoting a change. |
| Active | `true` for a new module | Disabled objects may be excluded from relevant runtime managers/use. Disable only after checking dependants. |
| Archived | Lifecycle state controlled by module actions | Removes an object from normal active views without proving that deletion is safe. |
| Module notes | Empty list initially | Record public-safe operational context; never store credentials or customer data. |

## Persistence and runtime

After you save a module, reopen it in the intended environment to verify the change. Follow the module’s refresh or restart procedure, then check a run that uses it.

Before rename, disable, archive or delete, follow [module lifecycle actions](lifecycle-actions.md) and inspect usage/relations.
