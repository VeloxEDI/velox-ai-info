---
title: "Transformations, output and reusable logic"
description: "Choose Maps, Reports, SQL Scripts, Scriptlets or Variable Groups for reusable Velox processing logic."
sidebar_position: 10
classification: public
status: approved
owner: Cam Hart
keywords: [Map, Report, SQL Script, Scriptlet, Variable Group]
---

Choose a Map to transform records, a Report to present them, or a reusable script, variable or prompt to share logic between Flows.

| Module | Use it for | Runtime boundary |
| --- | --- | --- |
| [Map](maps/index.md) | Transform structured source records into destination records | In a Flow, the Map reads its source and writes the selected destination. Check the resulting rows or file. |
| [Report](reports/index.md) | Design ReportBuilder output over a Definition | A Report step renders to viewer, printer, file, email or REST response. |
| [SQL Script](sql-scripts.md) | Save a named interactive SQL workspace tied to a DB Connection | Run the saved SQL from its editor. To execute SQL as part of a Flow, enter the statement on a Custom SQL step. |
| [Scriptlet](scriptlets.md) | Share Velox Scripting include code | Script-aware modules load it from the selected environment’s cache. |
| [Variable Group](variables.md) | Share named settings, such as a folder or a partner code | Use the group and variable codes in tags or scripts to read the value for this environment. |
| [AI Prompt](ai-prompts.md) | Reuse instructions and a response schema from scripts | The calling script initiates the provider request and handles the response. |

Create and test the underlying [Definitions](../data-definitions/index.md) first. Use [Check Usage](../../administer-velox/modules-and-folders/index.md) before modifying shared script text, variable codes or Definition fields.
