---
title: "Velox glossary"
description: "Definitions for Velox configuration, execution, logging, Transport and portal terms."
sidebar_position: 90
classification: public
status: approved
owner: Cam Hart
keywords: [Velox glossary, Action, Flow, Definition, Transport]
---

| Term | Meaning |
| --- | --- |
| Action | Some Designer controls use **Action** for a Flow or one of its steps. A **Flow** defines the whole job. A **step** is one operation in that job. |
| API module | Groups REST Flows and produces their OpenAPI description. Set access rules on the gateway and API service. |
| Code Library | Generated reference for Velox Scripting declarations available in Velox; the installed copy is release-specific. |
| Connection | Settings for opening a database or locating files. |
| Definition | Structured description of database or file data used by Flows, Maps, Reports and APIs. |
| Designer | Windows application used to configure/test Velox and inspect logs/services. |
| Environment/context | Selected production or test configuration/data connection set. |
| FID | The unique ID of a module. It stays the same when you rename or move the module. |
| File lifecycle | Read/write/download/audit/error/issue/temp/Transport/delete handling across configured File Connection folders. |
| Flow | A saved integration that defines its data, ordered steps, trigger and logging settings. |
| Flow data item | A named source or destination within a Flow. It selects the shared Definition and supplies the values for this Flow. |
| General Setup | Shared configuration module read by Designer/services for runtime, email, network, API, logging and retry settings. |
| Issue | A status that identifies a problem with the data or business rules. Read the log entry to find the affected record. |
| Linked Flow | Successor Flow configured to run sequentially after a parent succeeds. |
| Log number | Identifies one saved log. Give this number to someone who needs to find the same run. |
| Map | Module that transforms data from a source Definition/view to a destination Definition/view. |
| Module | A saved group of settings for one job, such as connecting to a database, transforming a record or sending a file. |
| OpenAPI | A document that tells clients which API paths and methods they can call, which credentials to provide and what data to send or expect. |
| Velox Scripting | The Object Pascal-based language used in Maps, Scriptlets and Flow events. |
| PKB | Internal Product Knowledge Base derived from source; not the public user site. |
| Report | A layout that turns data into formatted output for a file, printer, email or API response. |
| REST Flow | Flow configured with REST endpoint/method/request/response metadata for Velox API Service. |
| Scriptlet | Reusable script code that a supported Flow, Map or Transport script can include. |
| Sub Action | A step that calls another Flow at that position in the parent Flow. |
| Test context | Separate configured environment; it reduces production risk but Test Run can still cause real external side effects. |
| Transport | Protocol-specific inbound/outbound exchange configuration and runtime operation. |
| Transport Log | Shows a delivery item, its attempts and its last result. Use it to follow work queued by a Flow. |
| Variable Group | A set of named, typed values that scripts and tag fields can share. |
| Velox API Service | Windows service that hosts core REST Flow endpoints. |
| Velox Service | Windows service that hosts schedules, file monitors and inbound/outbound Transport processing. |
| VxConfig | The environment’s configuration database. It holds Velox modules and Flow logs. |
| VxData | User/business data platform used by integrations and the VxData portal. |

Use the [core concepts](../getting-started/core-concepts.md) page for relationships and the [module type catalogue](module-type-catalogue.md) for current active choices.
