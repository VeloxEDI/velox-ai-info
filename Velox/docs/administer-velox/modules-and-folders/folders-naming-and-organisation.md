---
title: "Configure folders, naming and organisation"
description: "Use Velox Folder modules and naming conventions to organise shared configuration safely."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Velox folders, module naming, organisation]
---

A Folder is a module that controls tree organisation and the module types that can appear beneath it. It does not create a separate security boundary, database transaction or service runtime.

| Setting | Type/default | Effect |
| --- | --- | --- |
| Folder name | string / `New Folder` | Display name used in the Designer tree and propagated to relation/display rows |
| Parent folder | Folder identity / unassigned | Creates the organisational hierarchy |
| Module mask | New folders include Folder, File Connection, DB and File Definitions, inbound and outbound Transports, Report, Variable Group, SQL Script, Scriptlet, Map, Flow and AI Prompt | Check the folder’s enabled module types when an item is missing. An existing folder can have a different saved selection. |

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

Deleting a Folder reparents child module rows to the deleted Folder's parent in the reviewed implementation. It does not delete every contained module. Before deleting, record the current hierarchy, check usage and verify the tree and relations after save.
