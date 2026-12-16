---
title: File Definitions authoring entry point
description: Routes agents to instructions and documentation for file definitions.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Codex
last_updated: "2026-12-15T06:11:30Z"
---

# File Definitions authoring entry point

Applies to: File Definitions and their format-specific field structures.

Before creating, editing or reviewing this type, read [shared rules](../common.md) and the [instruction catalogue](../README.md). Inspect [the product documentation](../../Velox/docs/design-and-build/data-definitions/file/index.md) and existing configuration for supported settings and behaviour.

No additional type-specific authoring convention has been recorded here yet. Follow shared rules and product documentation; do not infer unsupported behaviour from this scaffold. Add future conventions as separate files in this folder and require them here.

For JSON, identify the record root and whether its children are array entries or named object members. Use two distinct records to check the selection. For Excel output, identify a new workbook, an existing workbook or a template before selecting the format. [JSON Definitions](../../Velox/docs/design-and-build/data-definitions/file/json.md) · [Excel Definitions](../../Velox/docs/design-and-build/data-definitions/file/excel.md)

Read the entry points for other object types this configuration depends on. Report documentation gaps and conflicts instead of inventing conventions. When maintaining these instructions, update the metadata. Validate documentation links only when explicitly requested.

