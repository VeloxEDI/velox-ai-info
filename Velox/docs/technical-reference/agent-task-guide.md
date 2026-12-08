---
title: Find and verify Velox configuration with an AI agent
description: Choose the source for a Velox question, follow a configuration into execution, and identify the evidence needed to report an outcome.
sidebar_position: 88
classification: public
status: approved
owner: Cam Hart
keywords: [agent, configuration review, evidence, Test, Production, MCP]
---

Start with the user's intended outcome, connection, environment and release. An agent answering “which file does this Flow write?” needs configuration evidence. An agent answering “was this order delivered?” also needs evidence from the specific run and, where required, the receiver.

| Question | Start here | Evidence to return |
| --- | --- | --- |
| Which objects must I configure? | [Module catalogue](module-type-catalogue.md), then the relevant [configuration fields](configuration-field-index.md) | The module type, its dependencies, selected fields and expected result. |
| What does this Flow actually use? | The authorised environment's configuration export or [live MCP investigation](velox-mcp-workflows.md#find-which-definition-a-flow-uses) | Flow identity, selected step, source, destination and referenced module. Check each binding even if all the modules exist. |
| Can this script use a particular method? | The [current Code Library](https://github.com/VeloxEDI/velox-ai-info/tree/main/CodeLibrary) and [scripting guidance](../design-and-build/scripting-code-library/index.md) | Declaring object, signature and applicable event. Record whether the script passed native Test Compile. |
| Why is a Report email missing an attachment? | [Report step delivery fields](../design-and-build/flows/steps/report-step.md) | Distinguish the rendered report filename from additional filesystem attachments. Obtain the received attachment list and runtime account’s file access before recommending a resend. |
| Why did the receiver reject a new `.xls` file? | [Excel Definitions](../design-and-build/data-definitions/file/excel.md) | Record whether the file was new, already present or generated from a template. Check the selected format and the actual workbook, as the filename alone cannot distinguish XLS from XLSX. |
| Why did a script stop after creating a dataset? | [CreateData](https://github.com/VeloxEDI/velox-ai-info/blob/main/CodeLibrary/Functions/Data/CreateData.md) and the action’s execution log | Identify the dataset, requested field definitions, first creation error and `Active` state. An empty active dataset is a valid initial result. |
| Which record does a business status describe? | [VxData portal workflows](../vxdata-portal/transaction-workflows.md) and the selected database’s schema/profile | Identify whether each row represents a header, line, event or issue. Report delivery evidence separately. |
| Did the run finish and deliver its output? | [Execution logs](../operate-and-troubleshoot/execution-logs.md), then [Transport logs](../operate-and-troubleshoot/transport-logs.md) | Return the Flow log number, queue status, attempts and last outcome. A new Sending record can have zero attempts. For a delivery claim, check the receiver when required. |

## Match the tool result to the question

| Agent task | Inputs and result to keep |
| --- | --- |
| Decide whether work is still running | Call `get_action_running` with the Flow’s `fid` and explicit `test_mode`. `is_running: true` confirms at least one execution. `false` means all selected sources replied and none found a match. `null` means the answer is unknown. When `complete` is false, `count` covers confirmed executions only. Recheck before replaying work. |
| Verify a Custom Script step | Read the Flow’s local data items, the step’s **Source Data** selection and the referenced Definition in the same environment. Even a logging-only script needs a source that opens for reading. After **Test Compile**, check the execution log for the message and final status. |
| Save a configuration note | Supply the topic, `test_mode` and the revision from `read_config_note`. For a new topic use `missing`. If the revision changed, reread and reconcile it. Report `saved`, the returned revision and `git_status` separately. `push_queued` means remote publication is still pending. |
| Check a database before suggesting a query | Pass the DB Connection FID and explicit `test_mode` to `get_database_context`. A `default-linked` profile identifies the built-in role. Inspect the actual tables and fields needed by the query before relying on a schema. |

For example, if no matching run is confirmed and one service is unavailable, report “No run was found on the responding services. The remaining service could not be checked.” Use the [MCP workflow guide](velox-mcp-workflows.md) to narrow the investigation.

## Review an agent-authored CFG

1. Compare the requested module and dependencies with the complete CFG package. Reconcile module identities, folder and activation state using the [packaging standard](https://github.com/VeloxEDI/velox-ai-info/blob/main/instructions/cfg-packaging.md).
2. Trace each Map’s source and destination to the Flow’s own data items. For example, in **Example Import**, a source label of **Orders** identifies a role. Confirm that the step points to the actual local component and that its Definition matches the Map. [Flow step bindings](../design-and-build/flows/steps/step-concepts-and-common-properties.md#verify-bindings-after-a-cfg-import)
3. Report the last check completed. A static check can confirm a reference exists in the package. A reopened Test Flow shows which selections Designer retained. Native **Test Compile** and a controlled execution answer separate questions. [Import and validate](../promote-and-govern/import-and-validate.md)

## Work through a synthetic case

A user asks why **Example Import** processes one line when an order contains two. In Test, suppose the sample is `{"lines":{"01":{"qty":2},"02":{"qty":3}}}`.

1. Identify the Flow and its folder. Trace the Map step's source data item to its JSON File Definition.
2. Compare the sample shape with the selected record root. For these data, **Object Array** at `lines` yields two records. A view rooted at `lines.01` selects a single sample member. Check the key and quantity mappings against [JSON definitions](../design-and-build/data-definitions/file/json.md).
3. If a change is authorised, reopen the saved Test Definition and inspect the two keys and quantities. Run the Flow only within the requested scope. Verify that both rows reach the intended destination.
4. Report the last stage you observed. For example, “The Test Definition read keys 01 and 02. The destination write still needs a Flow run.” If the destination was written, identify the two resulting rows and the matching run instead.

The public Velox AI knowledge repository contains configuration authoring rules, managed database profiles, scripting references and Designer accessibility guidance. Use the installed tool schema and live Designer state for the target release. [Find the right reference](https://github.com/VeloxEDI/velox-ai-info#find-the-right-reference) · [Choose an MCP tool](velox-mcp-tools.md)

## Additional AI Info

If an agent finds a member by name alone, follow it back to its object and event. For example, [List](https://github.com/VeloxEDI/velox-ai-info/blob/main/CodeLibrary/Variables/Helpers/List.md) supplies a list owned by one script. Two Map field events each have their own list. If both fields need the same accumulated data, identify where it will be populated and which events can read that state before generating either expression.

Refresh the public knowledge repository from its main branch before using a local copy. Read **Additional AI Info** on the matching Code Library entry for input choices, result handling and alternatives. Use the current contract when answering scripting questions. Keep the result of the installed editor’s **Test Compile** and the result of running the event as separate evidence.
