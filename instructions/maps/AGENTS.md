---
title: Maps authoring entry point
description: Routes agents to instructions and documentation for maps.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Codex
last_updated: "2026-12-15T06:11:30Z"
---

# Maps authoring entry point

Applies to: Map modules, field events and generated Map CFGs.

Before creating, editing or reviewing this type, read [shared rules](../common.md) and the [instruction catalogue](../README.md). Inspect [the product documentation](../../Velox/docs/design-and-build/transformations-output/maps/sources-targets-and-mappings.md) and existing configuration for supported settings and behaviour.

Read and follow [field-authoring.md](field-authoring.md) before generating, editing or reviewing Map field objects. This is the canonical standard for empty unmapped events and field `CompiledStatus`. Preserve its exceptions and separate CFG inspection from actual compilation/runtime testing.

For database destinations, apply the [database mapping standard](field-authoring.md#database-destination-mappings) and its [regression checks](field-authoring.md#database-mapping-regression-checks). Keep record decisions in BeforeMap and ordinary destination assignments in field OnMap wherever the configured destination supports native persistence.

For every meaningful Map event, follow [procedure-header context comments](field-authoring.md#procedure-header-context-comments): destination dataset for dataset/view events, destination dataset plus field for field events. Preserve and update comments when adapting mappings; keep verified native signatures/bindings unchanged and do not create handlers solely for comments. Kevin's automatic field OnMap/AfterMap comment observation is user-confirmed, not independently source-verified.

For Map event scripts, also follow [Scripts](../scripts/AGENTS.md): use managed helpers and verify each event's `Value` contract. Preserve meaningful field assignments and record-control logic.

Follow [native field-helper usage](../scripts/field-helpers.md) for concise field checks. Use `IsNullEmpty`/`NotNullEmpty` only when their documented semantics match; preserve exact-NULL/zero requirements and nonblank `AsString` output rather than introducing trimming or extra validation.

For a missing or duplicate destination row, identify the source view, the record keep decision and the specific field event. Test with two distinguishable input rows and check both count and field values. Record whether the evidence came from standalone Test Map or a Flow that can save the destination. [Map event sequence](../../CodeLibrary/ScriptingGuide/MapFlow.md)

Read the entry points for other object types this configuration depends on. Report documentation gaps and conflicts instead of inventing conventions. When maintaining these instructions, update the metadata. Validate documentation links only when explicitly requested.

