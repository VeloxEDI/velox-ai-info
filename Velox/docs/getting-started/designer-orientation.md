---
title: "Velox Designer orientation"
description: "Find modules, menus, managers and operational tools in Velox Designer"
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [designer, navigation, menus]
---

Open Designer and select your system connection. Check whether the title or environment selector shows Test or Production before you open a module for editing.

## Main areas

- The module tree groups reusable Connections, Definitions, Maps, Reports, Transports, Variables, Scriptlets, APIs and Flows. Context menus create, open, check usage, archive or manage relevant items.
- Setup editors hold a module's properties. Saving a shared module can affect multiple callers.
- Flow setup combines data, ordered steps, triggers and execution policy.
- Managers and logs expose Flow execution and Transport queue/delivery history.
- **Help > Code Library** opens the installed scripting reference.
- Service controls manage Windows services and Velox processing; stopping processing and stopping a service are distinct actions.

## Safe orientation exercise

1. Select the test context and read the connection name shown by Designer.
2. Type part of a module name in the tree search and press **Enter** to search the active environment’s database. **Ctrl+Enter** searches the full navigation tree. Designer highlights matches and brings the first matching Flow into view when it finds one.
3. Open an existing Test Flow and find its Data, Flow Configuration and Execution settings. Choose **Show in tree** to reveal the saved Flow in its folder while keeping the editor open. This control becomes available after a new module is saved.
4. Find its usage and execution-log actions, then close without saving.

If a command is missing, select the module it acts on. Then check your permissions and whether that component is installed. Read the environment name again before saving a change.

- [Create your first Flow](first-flow.md)
- [General Setup](../administer-velox/general-setup/index.md)
