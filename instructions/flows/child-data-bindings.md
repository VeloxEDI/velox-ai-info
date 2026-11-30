---
title: CFG Flow child-data bindings
description: Preserve native child-component ownership and action Source/Dest references when authoring CFG packages.
classification: public
status: review-required
owner: Kevin Tobias
last_updated_by: Kevin Tobias
last_updated: "2026-11-29T23:19:28Z"
---

# CFG Flow child-data bindings

Read this standard before generating, editing or reviewing Flow data items or Map, Transport and Custom Script action bindings in CFG output. Follow [CFG packaging](../cfg-packaging.md), [shared rules](../common.md) and the [generation checklist](../common.md#ai-generation-checklist). Keep the native `TvxActionMan` class even when prose calls the module a Process.

## User-verified combined correction

The user reported that an AI-authored CFG imported its Flow data items, but the Map action's Source Data and Destination Data selections appeared blank. The authored package reused generic component names such as `SSTInput` and `SSTOutput`. A repaired native export used `vxDefDB<number>` and `vxDefFile<number>` component names with matching unquoted `Source`/`Dest` references.

A revised package used unique native-style data-component names throughout its Flows, with matching references on Map, Transport and Custom Script actions. The user confirmed that the revised package imported with populated links.

These changes were tested together. This is evidence for the combined correction in that package; it does not establish that arbitrary component names are universally unsupported, that names alone caused the blank selections, or that any one individual change was independently necessary. The repaired package, original package and native import logs/build number were not supplied for direct comparison in this update.

## Authoring requirements

1. Follow a verified native export for the applicable version/type, including naming, declaration placement and ownership. **AI-assembled multi-Flow packages must use package-unique native-style identifiers for every named Flow child component**, including actions and script items as well as data items. Compare names case-insensitively. Update matching unquoted references within their owning Flow. Examples include `vxDefDB1`, `vxDefFile2`, `vxActionMap3` and `vxScriptItem4`; numeric suffixes are identifiers, not Definition identities. This is a conservative generated-package policy, not a proven rule about Delphi or every Velox importer/version. Implicit native containers such as `object TvxDefManager` have no instance identifier to rename.
2. Declare Flow-local data items under that Flow's `TvxDefManager`, as shown by the inspected native pattern. Keep their actual native classes: `TvxDefDB` for database data and `TvxDefFile` for file data. Shared Definition modules use different classes (`TvxDBDef` and `TvxFileDef`); they are not the child objects an action selects.
3. An action's `Source` and `Dest` reference the actual declared Flow child component names, unquoted. Do not substitute a Definition module's human-readable name, its GUID or a role label. Resolve against the correct owning Flow, not a similarly named data item in another Flow.
4. Keep module references distinct. A Flow child's `SourceFIDS` references its underlying Definition module, including when that child is used as an action's destination. A Map module's `SourceFIDS`/`DestFIDS` describe its underlying Definition references. These properties do not replace the action's component-valued `Source`/`Dest`.
5. Put human-readable labels in the appropriate native properties: `SourceName` for a Flow data item's role, `ActionName` for an action's label and `ModuleName` for a real module's display name. Do not rename native properties to match display terminology.
6. Verify Map Source and Dest against the declared data items and the selected Map's expected types/Definitions. Outbound Transport Source requires a file data item in the documented profile. Custom Script Source requires a compatible Definition-backed item. Follow verified native patterns for any version-specific exception or additional action class; do not guess a class from a component name's prefix alone.
7. Verify `FileMonitor` against the owning Flow's file data item under `TvxDefManager`. The inspected native export uses an unquoted `FileMonitor = vxDefFile<number>` with `ScheduleType = fstMonitor`; shared file-monitor documentation requires selecting Flow file data. A monitor trigger needs a selection; an explicitly `nil` selection on a non-monitor trigger is allowed by this static profile. Other trigger formats remain subject to native review.
8. Where selected Map metadata is available, compare Map `SourceFIDS` with the bound source child's `SourceFIDS`, and Map `DestFIDS` with the destination child's `SourceFIDS`. Equal DB/file classes alone do not establish exact Definition compatibility. Document reviewed compatible alternatives, target-provided dependencies and legitimate native exceptions with the owning Flow/action/property, expected and actual identities/classes, reason, reviewer and native evidence/build where available. Confirm target-provided dependencies in the actual target environment; missing contract evidence is unverified.
9. Preserve native containers, classes, module/Definition GUIDs, labels, scripts, SQL and unrelated properties. Do not change component identifiers by global text replacement or rewrite strings/script code that happen to contain their names. Review any such text separately if it intentionally depends on component names.
10. Validate the **complete final CFG after assembly**, after renaming and after any later changes. Per-Flow, fragment or sharded checks are supplementary and cannot satisfy package-wide validation. Reconcile Flow/module counts with the requested package: a wrapped shard can look structurally complete to a static checker.

## Bulk assembly observation and limits

The user reported an AI-generated bulk CFG assembled from independently saved Flows while retaining their child names. It contained **208 Flows and 373 Flow data components**; `vxDefFile1` occurred in **75 Flows**. The original complete CFG produced **354 package-name-reuse warnings and 58 naming-preference warnings, zero errors and a successful exit**. Checking individual fragments concealed cross-Flow reuse. After import, the user reported blank Map Source/Destination and Transport Source selections throughout the package.

A repair renamed **725 named Flow child components** and updated **512 matching component references**, preserving GUIDs, native containers, scripts, SQL and other configuration. The user confirmed a **one-Flow repair test restored the bindings**. The declaration/reference changes were tested together. Full repaired bulk-package import has **not** been confirmed; native Test Compile and runtime execution remain unverified. The Velox build was not recorded and the precise importer/reference-resolution mechanism is unknown.

Component-name reuse/native reference resolution is the leading explanation, not a proven universal importer rule or isolated proof that any single edit was necessary. This later bulk observation is distinct from the earlier combined correction above. The package counts and outcomes are user-provided evidence, not results reproduced by this repository's synthetic fixtures.

## Generic structural example

This fragment shows child ownership and three action bindings. It deliberately omits wrapper details, module identities/references, action module selection, scripts and other required native metadata. It is not a complete importable or compiled CFG. There are no customer identifiers, GUIDs or credentials in the example.

```text
object ExampleProcess: TvxActionMan
  Active = False
  object vxActionMap1: TvxActionMap
    ActionName = 'Example mapping'
    Source = vxDefDB1
    Dest = vxDefFile2
  end
  object vxActionTransport1: TvxActionTransport
    ActionName = 'Example outbound registration'
    Source = vxDefFile2
  end
  object vxActionCustomScript1: TvxActionCustomScript
    ActionName = 'Example script'
    Source = vxDefDB1
  end
  object TvxDefManager
    object vxDefDB1: TvxDefDB
      SourceName = 'Example input'
      SourceType = fstDatabase
    end
    object vxDefFile2: TvxDefFile
      SourceName = 'Example output'
      SourceType = fstFile
    end
  end
end
```

The references can precede the declared data items in the native layout. The Map points at the declared DB/file children, Transport points at the file child and Custom Script points at the DB child. The role labels do not replace these component references. Before producing a complete package, supply and verify the omitted real module references and selected Map's contract.

## Static regression checks

The existing checker remains available for supplementary repository/CFG reference checks:

```text
node --test tools/tests/check-cfg-bindings.test.mjs
node tools/check-cfg-bindings.mjs
```

The read-only checker examines CFG files and relevant CFG fragments in Markdown. It reports missing/nil/quoted or unresolved action references, incorrect owning Flows/containers, ambiguous local data children and incompatible known classes. When selected Map metadata is included, it checks known SourceType/DestType. Outbound Transport Source requires a file child; Custom Script Source requires a DB/file child.

The existing checker does **not** enforce the package-wide authoring policy: cross-Flow data-name reuse remains a warning, and action/script child-name uniqueness, FileMonitor references and exact Map Definition identity comparisons require separate review. A successful exit with reuse warnings does not satisfy the mandatory naming policy. Review the complete final package against every authoring requirement above, even when static checks pass.

The checker models an inspected text-stream subset; it is not a complete native importer/parser. It does not prove target dependency existence, field/schema compatibility, package completeness against the user request or native binding. Inspect native evidence and shared documentation before assuming additional selectors/classes are supported. Deliberately invalid Markdown examples need `velox-cfg="invalid" reason="..."` and a visible do-not-copy label. Report static findings and remaining manual/native checks explicitly.

## Native import and persistence verification

After import, reopen each Flow and inspect Map source/destination, Transport source, Custom Script source and FileMonitor selections. Save and reopen as appropriate to confirm persistence; compare with the package manifest and expected Flow/module counts. An imported data-item list alone does not demonstrate that action selections were bound correctly.

Record these results separately:

- **Static validation:** reference resolution, ownership and class checks.
- **Native import/binding:** actual populated selections in the target Velox build, including reopening/persistence checks.
- **Native compilation:** Test Compile in each owning event/module context; authored CompiledStatus is not compilation evidence.
- **Execution:** controlled test results and permitted side effects.

Do not claim a static pass reproduces the user-observed successful native import. If any native gate is unavailable, say not performed/unverified.

## Sources and evidence limits

- **User report:** blank Map selections and the successful revised-package outcome above. The correction was combined, with no isolated causal proof.
- **Inspected native export pattern:** the bundled `example-order-import.cfg` in the local `velox-ai-plugins` skill references declares Map and Custom Script actions using unquoted component references to `TvxDefDB`/`TvxDefFile` children under the Flow's `TvxDefManager`. It corroborates the structure, not a universal naming ban or the exact repaired-package outcome. No customer content was copied from it.
- **Additional native inspection for this update:** the same export has `fstMonitor`/FileMonitor pointing to its local `TvxDefFile`, and its selected `TvxMap` SourceFIDS/DestFIDS agree with the corresponding data children's SourceFIDS. This supports these selectors/contracts; it does not establish a package-wide importer name-resolution algorithm. [File-monitor guidance](../../Velox/docs/design-and-build/flows/triggers/file-monitors.md) and [Map Definition references](../../Velox/docs/design-and-build/transformations-output/maps/sources-targets-and-mappings.md) corroborate their meaning. No other action selectors were added without evidence.
- **Existing product documentation:** [common action properties](../../Velox/docs/design-and-build/flows/steps/step-concepts-and-common-properties.md), [database Flow data](../../Velox/docs/design-and-build/flows/data/database-data-items.md), [file Flow data](../../Velox/docs/design-and-build/flows/data/file-data-items.md), [Map actions](../../Velox/docs/design-and-build/flows/steps/map-step.md), [outbound Transport actions](../../Velox/docs/design-and-build/flows/steps/outbound-transport-step.md) and [Custom Script actions](../../Velox/docs/design-and-build/flows/steps/custom-script-step.md) support the distinction between Flow-local data, module references and action-specific type requirements.

The native importer implementation was not reverified. This documentation/check update did not import, compile or execute a CFG in Velox and did not change any customer configuration. Native binding and compilation of the illustrative fragment remain unverified.

## Published plugin follow-up required

Work in this update is confined to `velox-ai-info`. A separate update to the **published configuration plugin's SKILL.md** is still required: before generation, explicitly retrieve and follow shared repository `AGENTS.md`, `instructions/README.md`, `instructions/common.md`, `instructions/cfg-packaging.md`, every applicable type entry point and linked standard (including this one). Do not rely on search snippets, bundled copies or automatic nested-instruction loading. Ensure package-unique names and review bindings in the complete assembled final output; fragment checks are supplementary. If instructions or required evidence cannot be retrieved, report the missing gate rather than claiming validation. Do not modify installed plugin caches as a substitute for publishing that separate plugin change.
