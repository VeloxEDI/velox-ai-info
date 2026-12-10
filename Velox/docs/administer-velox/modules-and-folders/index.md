---
title: "Work with modules and folders"
description: "Find, organise and manage the reusable configuration objects used by Velox integrations."
sidebar_position: 10
classification: public
status: approved
owner: Cam Hart
keywords: [Velox modules, folders, configuration objects]
---

A module holds settings that several Flows can use. Before changing a shared Connection, Definition, Map or Transport, check which Flows depend on it.

- Use the [module catalogue](module-catalogue.md) to choose the correct object type.
- Review [common module properties](common-module-properties.md) before editing a concrete type.
- Use [folders, naming and organisation](folders-naming-and-organisation.md) to keep the tree navigable without confusing folders with runtime isolation.
- Follow [module lifecycle actions](lifecycle-actions.md) for creation, cloning, enabling, archiving and deletion.

For example, use **Check Usage** on a File Connection before changing its folder. Open each listed Flow to see what it reads or writes there.
