---
title: "Configure a Custom Script step"
description: "Configure, compile and safely execute Flow-scoped Velox script items against selected source data."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [Custom Script step, Velox Scripting, compile status, Flow script]
---

Select the source data before you write a Custom Script step. Use the script for a calculation, check or decision that belongs to this Flow.

## Technical reference

| Setting | Default | Effect |
| --- | --- | --- |
| **Source Data** | None | Required. Select a Flow data item whose Definition can open for reading, even when the script only logs a message. |
| **Script item name** | New Script Item | Display/log identity. |
| **Formula** | Empty until a template is created | Velox script text compiled/executed at runtime. |
| **Compiled status** | New script | Use **Test Compile** in the script editor and read the result. Recompile after changing a referenced field or helper. |
| **Source Type** | DB or File Definition | Filters the **Source Data** list. Select the type of the data item that the event reads. |

## Procedure

1. Select the narrowest source data item and create/edit the script.
2. Use **Help > Code Library** for the exact functions in the installed Velox version.
3. Compile until the Designer reports success; then save, reopen and compile again.
4. Test valid, empty, null, boundary and deliberately rejected data.
5. Run the step with the selected Test source. Inspect its message and outcome in the Flow log. The event starts with `Value` set to `True`. Returning `False` makes the step log an error.

Script exceptions and user-failed results are logged and stop normal processing. A script can also call database, filesystem, process or network functions with the runtime account's privileges; Test Run does not automatically neutralise those calls. Do not place secrets in source or logs, do not construct SQL/commands from untrusted text without appropriate parameterisation/validation, and document every external side effect. See [scripting concepts](../../scripting-code-library/scripting-concepts.md) and [retry/failure semantics](../runtime/retry-failure-and-cancellation.md).

## Additional AI Info

When generating a logging-only Custom Script, trace **Source Data** to a real data item in the Flow and to its readable Definition. A script may compile but never reach its first log statement if opening that source fails. Check the source-open result before changing the script.
