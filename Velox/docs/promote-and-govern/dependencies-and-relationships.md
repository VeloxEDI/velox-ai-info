---
title: "Configuration dependencies and relationships"
description: "Find the complete module graph that must be evaluated for a Velox change."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [dependencies, relationships, Check Usage, FID]
---

Start with the Flow you plan to change. Identify its Connections, Definitions, Maps, Reports and Transports, then check which other Flows use those same modules.

## Build the dependency scope

1. Start from the changed top-level module and use **Check Usage** to identify callers and shared consumers.
2. Review each configured field that selects another module, including Flow data, step modules, request/response Definitions, script includes and linked Flows.
3. Record infrastructure dependencies that are intentionally environment-owned: DB/File Connections, credentials, paths, proxy values, service settings and API server URLs.
4. Identify downstream assets outside ordinary module promotion: database objects/schema, runtime files, certificates/keys, binaries, external endpoints and gateway configuration.
5. Decide for each item whether to create, update, retain, duplicate or deploy separately in the target.

## Export behaviour

When you export a Flow, the package can include the Definitions, Maps, Reports and Transports it uses. A Map or Scriptlet can also bring in Scriptlets and Variable Groups. Velox includes each ID once and can omit default modules. Check the target environment for the defaults the Flow needs.

Automatic inclusion is a useful starting inventory, not an approval decision. Inspect the resulting importer list and never assume a same-named target object has the same identity or settings.

After import, verify both directions: every required dependency resolves, and no shared target consumer was unintentionally changed. See [export and package](export-and-package.md) and [import and validate](import-and-validate.md).
