---
title: "Configure folders, naming and organisation"
description: "Use Velox Folder modules and naming conventions to organise shared configuration safely."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Velox folders, module naming, organisation]
---

Use a Folder to group related modules in the Designer tree. Choose which module types Designer can put in it. Moving a module changes where users find it.

## Technical reference

| Setting | Type/default | Effect |
| --- | --- | --- |
| Folder name | string / `New Folder` | Name shown in the Designer tree and in module lists. |
| Parent folder | Folder identity / unassigned | Creates the organisational hierarchy |
| **Allowed module types** | Checkboxes | Select DB Connection, File Connection, DB Definition, File Definition, Inbound Transport, Outbound Transport, Report, Variable Group, AI Prompt, SQL Script, Scriptlet, Map, Flow or API to allow that type in this folder. New folders allow all the listed types except DB Connection and API. Child folders are always available. |
| **Notes** | Text | Stores information about how the team uses the folder. |

## Move a saved module

1. Open the module in its intended environment. Choose **Show in tree** to see its currently saved location.
2. In **Folder**, select a destination that accepts the module type, or choose **\<No folder\>** for the group root. When moving a Folder, its own descendants are excluded from the available parents.
3. Save the module and use **Show in tree** again to check the result. If the destination has become unavailable, Designer keeps the editor open. Select another folder before saving.

## Naming guidance

- Name objects by stable business/technical purpose rather than a temporary ticket or person's name.
- Distinguish direction and environment-sensitive endpoint role where it prevents selection errors, but do not encode credentials or production identifiers.
- Keep shared dependencies discoverable; avoid duplicating a Connection or Definition merely to place it in another folder.
- Use Folder depth only when it improves navigation for operators and implementers.

## Delete behaviour

Deleting a Folder moves its immediate children to its parent. Record the hierarchy and check where the children will appear before deleting it. Reopen the tree and check the affected modules afterwards.
