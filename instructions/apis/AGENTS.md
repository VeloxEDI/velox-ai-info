---
title: APIs authoring entry point
description: Routes agents to instructions and documentation for apis.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Codex
last_updated: "2026-12-15T06:11:30Z"
---

# APIs authoring entry point

Applies to: API modules, REST Flows and OpenAPI configuration.

Before creating, editing or reviewing this type, read [shared rules](../common.md) and the [instruction catalogue](../README.md). Inspect [the product documentation](../../Velox/docs/design-and-build/apis-and-openapi/index.md) and existing configuration for supported settings and behaviour.

No additional type-specific authoring convention has been recorded here yet. Follow shared rules and product documentation; do not infer unsupported behaviour from this scaffold. Add future conventions as separate files in this folder and require them here.

For a portal-triggered Flow, record whether the user requested a print or a Flow action. Match the actual HTTP method and path to the deployed REST Flow. The mapping in the portal establishes which Flow was selected. Use the execution log and the caller’s response to verify that the request reached it. [Portal Flow actions](../../Velox/docs/vxdata-portal/flow-actions.md)

Read the entry points for other object types this configuration depends on. Report documentation gaps and conflicts instead of inventing conventions. When maintaining these instructions, update the metadata. Validate documentation links only when explicitly requested.

