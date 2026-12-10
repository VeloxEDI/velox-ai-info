---
title: "Common Data Definition properties"
description: "Understand the shared module, string handling and Connection relationships of Velox Data Definitions."
sidebar_position: 25
classification: public
status: approved
owner: Cam Hart
keywords: [Data Definition properties, string trim, truncate, File Connection]
---

Use a Definition to describe the records and fields that a Flow reads or writes. If several Maps or Reports use the same Definition, check their fields before changing the design.

## Technical reference

| Property | What to enter and what it changes |
| --- | --- |
| **DB Definition Name** or **File Definition Name** | Give the record structure a name you can recognise in a Flow, Map or Report. |
| **DB Connections** on a DB Definition | Add the databases needed by the dataviews. Choose the connection for each query in **Design**. See [DB Definition properties](database-definitions.md#technical-reference). |
| **File Connection** on a File Definition | Select the Connection that supplies the folder and filename settings. Choose the format and record structure on the Definition. See [File Definition properties](file/index.md#technical-reference). |
| **Design** | Add the dataviews and fields. A change to a field name, type or size affects the modules that read or write it. For a file, see [record and field properties](file/index.md#record-and-field-properties-in-design). |
| **Folder / Notes** | Choose where to find the Definition in Designer and record what the data represents. |

For example, if a sender expands its customer code from eight characters to twelve, check the input field size, the matching Map field and the destination column. Run a sample with a twelve-character code and compare the value at the destination.
