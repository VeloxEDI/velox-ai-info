---
title: "Configure Data Definitions"
description: "Choose and configure the database or file structures used by Velox Flows, Maps and Reports."
sidebar_position: 10
classification: public
status: approved
owner: Cam Hart
keywords: [Data Definition, DB Definition, File Definition]
---

Set up and test a Connection first. Then create a Definition to describe the records, fields and parameters a Flow will use.

- Review [Definition concepts](definition-concepts.md) and [common properties](common-definition-properties.md).
- Use a [DB Definition](database-definitions.md) for database data views, criteria and transactional updates.
- Choose a [File Definition](file/index.md) for Flat, XML, JSON, EDI or Excel data.

Before changing a field, delimiter or update rule, use **Check Usage**. Open each Map, Report, Flow or REST endpoint that reads that Definition and test it with the changed field.
