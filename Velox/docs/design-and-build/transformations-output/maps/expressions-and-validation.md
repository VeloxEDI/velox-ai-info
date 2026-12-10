---
title: "Map expressions and validation"
description: "Use Map view and field events, global script, Scriptlets and variables with explicit compile and result validation."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [Map expression, BeforeMap, OnMap, AfterMap, GlobalScript]
---

Map a field directly when the destination needs the source value unchanged. Use an expression or event when you need to calculate a value, apply a condition or act on a record.

## Script locations

The event editor provides **On Start Map**, **Before Map**, **On Map**, **After Map**, **After Detail Map**, **Linked Data** and **On End Map**, plus a Map-level **Global Script**. Open the event on the field or view where the value is needed.

Execution creates/synchronises data sources, runs start/view/field events, maps primary keys, processes linked data and finishes end events. The exact available fields/locals depend on the event scope; do not copy an expression between scopes without recompiling and testing it.

## Rules

- Use **Help > Code Library** for the functions in the installed Velox version.
- Keep business rules deterministic and state their inputs, output type, null behaviour and failure result.
- Use [Scriptlets](../scriptlets.md) for genuinely shared code and [Variable Groups](../variables.md) for governed shared values.
- Do not place credentials in script text or ordinary variables.
- Validate text before constructing SQL, paths, commands or external requests.
- Treat a successful compile as syntax/type evidence, not as proof of business correctness.

## Test matrix

Compile each event. Run one record that should write a destination row and another that should be skipped. Compare the actual rows with your expected values. Also test empty input, repeated detail rows and values at the field limits. If a write fails, find the record and error in the log.

See [scripting concepts](../../scripting-code-library/scripting-concepts.md) and [Map runtime](runtime-and-troubleshooting.md).

## Additional AI Info

Before supplying an expression, identify the destination view, field and event. A field event can assign a Boolean as field data. A record event can use a Boolean to keep or cancel the record. Test one row that should pass and one that should be excluded, and compare the resulting fields and row count.
