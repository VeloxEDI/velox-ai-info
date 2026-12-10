---
title: "Common module properties"
description: "Understand identity, folder, revision, state and notes shared by Velox modules."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [module properties, active, revision, folder, notes]
---

Open the module in the environment you intend to change. Check its name, folder and revision. Use **Check Usage** before editing a module that other Flows might share.

<span id="persistence-and-runtime"></span>

## Technical reference

| Property | Effect |
| --- | --- |
| Module name / Description | Identifies the module in Designer and in selection lists. Renaming a module keeps its identity. Check name-based references such as Variable Group codes and Scriptlet includes. |
| Folder | Chooses where the module appears in the tree. Select a folder that accepts the module type. Use **Show in tree** after saving to see the result. |
| FID | Identifies the module across references. Two modules can have similar names and different FIDs. Check the FID when matching an export or a log to a module. |
| Version / Velox version | Shows product version information associated with the saved configuration. |
| Production / Test revision | Shows which revision you are viewing or comparing. Reopen the module if someone else saves a change while you are editing it. |
| Active | Where the editor offers this setting, clear it to disable the module for the work it controls. Check dependent Flows before changing it. |
| Archived | Shows the lifecycle state. An archived module can still have references from other modules. |
| Notes | Stores free text for the next editor. Describe prerequisites or a way to check the result. Use credential fields for passwords. |

## Verify a change

Save and reopen the module in the same environment. Check the edited value, then run a sample with the Flow or service that uses it. See [Move a saved module](folders-naming-and-organisation.md#move-a-saved-module) or [module lifecycle actions](lifecycle-actions.md).
