---
title: DB connections authoring entry point
description: Routes agents to instructions and documentation for db connections.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Codex
last_updated: "2026-12-15T06:11:30Z"
---

# DB connections authoring entry point

Applies to: Database connection modules and their provider settings.

Before creating, editing or reviewing this type, read [shared rules](../common.md) and the [instruction catalogue](../README.md). Inspect [the product documentation](../../Velox/docs/design-and-build/connections/database/index.md) and existing configuration for supported settings and behaviour.

No additional type-specific authoring convention has been recorded here yet. Follow shared rules and product documentation; do not infer unsupported behaviour from this scaffold. Add future conventions as separate files in this folder and require them here.

When the agent needs a live schema, select the DB Connection FID and environment and read the connection’s database context. Confirm the required table and columns in that database before proposing a query. A managed profile supplies business context. [Agent task guide](../../Velox/docs/technical-reference/agent-task-guide.md)

Read the entry points for other object types this configuration depends on. Report documentation gaps and conflicts instead of inventing conventions. When maintaining these instructions, update the metadata. Validate documentation links only when explicitly requested.

