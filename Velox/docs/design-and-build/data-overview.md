---
title: "Connect and define data"
description: "Configure reusable access and structured data views"
sidebar_position: 20
slug: /data/
classification: public
status: approved
owner: Cam Hart
keywords:
  - "data"
  - "connections"
  - "definitions"
---

Start with the location of the data. Configure a Connection to reach it, then a Definition to describe it to Flows, Maps and Reports.

## Choose a path

- **Understand the model** — start with [Connection concepts](connections/connection-concepts.md) and [Data Definition concepts](data-definitions/definition-concepts.md).
- **Connect to a database** — [configure a DB Connection](connections/database/index.md), then use it in a [DB Definition](data-definitions/database-definitions.md).
- **Work with files** — [configure a File Connection](connections/file/index.md), then describe the format with a [File Definition](data-definitions/file/index.md).

## Connections provide access

A Connection stores reusable access details. A DB Connection identifies a database endpoint and its authentication method. A File Connection identifies the folders, file patterns and naming rules used while processing files.

Read [Connection concepts](connections/connection-concepts.md) before creating either type. It explains reuse, runtime account permissions and why a successful configuration test is only one part of validation.

## Definitions describe structure

A Definition describes the data that Velox reads or writes. DB Definitions contain database dataviews and queries. File Definitions contain dataviews plus format-specific rules for flat files, CSV, XML, JSON, EDI or Excel.

Read [Data Definition concepts](data-definitions/definition-concepts.md) to understand dataviews, fields, parameters and how Definitions are used by other modules.

## Complete the configuration

Create and test the Connection first. Then use it in the Definition. If you change either later, run each affected Flow with the same account and type of data it uses in service.
