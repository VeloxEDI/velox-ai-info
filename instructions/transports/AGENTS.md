---
title: Transports authoring entry point
description: Routes agents to instructions and documentation for transports.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Codex
last_updated: "2026-12-15T06:11:30Z"
---

# Transports authoring entry point

Applies to: Transport modules and transport-specific configuration.

Before creating, editing or reviewing this type, read [shared rules](../common.md) and the [instruction catalogue](../README.md). Inspect [the product documentation](../../Velox/docs/design-and-build/transports/index.md) and existing configuration for supported settings and behaviour.

No additional type-specific authoring convention has been recorded here yet. Follow shared rules and product documentation; do not infer unsupported behaviour from this scaffold. Add future conventions as separate files in this folder and require them here.

For outbound delivery, trace one file from the Flow log to its Transport record, attempts and last result. Report a pending first send when the record is queued with zero attempts. Check the receiver’s acknowledgement when the requested outcome is acceptance. [Outbound Transport step](../../Velox/docs/design-and-build/flows/steps/outbound-transport-step.md)

Read the entry points for other object types this configuration depends on. Report documentation gaps and conflicts instead of inventing conventions. When maintaining these instructions, update the metadata. Validate documentation links only when explicitly requested.

