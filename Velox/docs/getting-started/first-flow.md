---
title: "Create your first Flow"
description: "Build, run and verify a simple example Flow in a test context"
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [flow, tutorial, test-run]
---

Create a manually run Flow with one script step. It writes a message to the execution log. You can complete the exercise without a business-data Connection, file or Transport.

## Prerequisites

Use Designer in the test configuration with permission to create a Flow. Confirm no schedule or file monitor will be enabled.

## Build the Flow

1. Under **Flows**, create a Flow named `Tutorial - First Flow`.
2. Keep its trigger manual: do not enable a schedule or file monitor.
3. Add a **Custom Script** Flow step named `Record tutorial message`.
4. In the Script Editor, keep the generated event declaration. Inside its `begin` and `end` block, add `LogInfo('First Flow tutorial completed');`. This adds one informational message to the execution log.
5. Select **Test Compile**, save the step and save the Flow.

Reopen the Flow. It should contain one active step and have no automatic trigger.

## Run and verify

1. Select **Test Run** or the controlled manual run action.
2. Open the execution result and confirm successful status and the tutorial message.
3. Confirm the same run contains your tutorial message and has no outbound Transport or business-data step. The saved Flow and its execution log are expected records.

Compile success does not prove runtime behaviour; the execution log is the checkpoint.

## Clean up

Archive or delete the tutorial Flow under local policy after checking it is not used by another module. If the run fails, retain the error, verify the logging signature and script context, and retry only after the cause is understood.

- [Create and configure Flows](../design-and-build/flows/create-flow.md)
- [Review Execution Logs](../operate-and-troubleshoot/execution-logs.md)
