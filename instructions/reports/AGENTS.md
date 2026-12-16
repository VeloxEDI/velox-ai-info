---
title: Reports authoring entry point
description: Routes agents to instructions and documentation for reports.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Codex
last_updated: "2026-12-15T06:11:30Z"
---

# Reports authoring entry point

Applies to: Report modules, layout, output and delivery.

Before creating, editing or reviewing this type, read [shared rules](../common.md) and the [instruction catalogue](../README.md). Inspect [the product documentation](../../Velox/docs/design-and-build/transformations-output/reports/index.md) and existing configuration for supported settings and behaviour.

No additional type-specific authoring convention has been recorded here yet. Follow shared rules and product documentation; do not infer unsupported behaviour from this scaffold. Add future conventions as separate files in this folder and require them here.

For an emailed report, identify the generated report filename and the extra attachment paths separately. Check both against the received message from the same run. Verify filesystem paths under the account that executed the report. [Report step](../../Velox/docs/design-and-build/flows/steps/report-step.md)

Read the entry points for other object types this configuration depends on. Report documentation gaps and conflicts instead of inventing conventions. When maintaining these instructions, update the metadata. Validate documentation links only when explicitly requested.

