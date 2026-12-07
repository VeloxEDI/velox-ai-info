---
title: "Configure a Map step"
description: "Select a Map and compatible source and destination Flow data, then verify transformation and save behaviour."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [Map step, Flow, source data, destination data, transformation]
---

Use a Map step to transform data inside a Flow. Choose the Map, the Flow data item it reads and the item it writes. The [common step properties](step-concepts-and-common-properties.md) control when the step runs.

| Field | Required | Effect |
| --- | --- | --- |
| **Map** | Yes | Select the Map that transforms the source into the destination format. |
| **Source Data** | Yes | Compatible item opened for read. The Map's designed source type controls the selector. |
| **Destination Data** | Yes | Compatible item opened for output/save. |
| **Ignore empty source data** | Optional | Allows the step to continue without source rows only where empty input is a valid business result. |
| **Active** | Yes | New step is active; clear it while an incomplete change is saved. |

## Configure and verify

1. Test the source/destination Definitions independently.
2. Select the reviewed [Map](../../transformations-output/maps/index.md), source and destination.
3. Reopen the step and check that the source and destination point to the intended Flow data items.
4. Test zero, one and multiple records, nulls, invalid values, parent/detail structures and destination write errors.
5. Compare source counts, mapped/rejected counts and committed destination data.

The runtime catches Map exceptions and records a Map error, which stops normal later steps. A live successful attempt later commits Definition-backed data; a failed/test attempt requests rollback. Files, commands and other external effects are outside that database rollback. Changing the Map or either Definition can invalidate field references without changing the step name, so use dependency checks and rerun the full contract suite.

## Additional AI Info

Trace one row from the Flow’s selected source data item through the Map’s source view and into the destination field. After import, reopen the step and read both selected data items. For evidence of a stored result, identify whether the check used standalone **Test Map** or a Flow execution and inspect the destination used by that run.
