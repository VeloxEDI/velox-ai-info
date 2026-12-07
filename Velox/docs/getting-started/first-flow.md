---
title: "Create your first Flow"
description: "Build, run and verify a simple example Flow in a test context"
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [flow, tutorial, test-run]
---

Create a manual Flow in Test that reads one example row and writes a message to its execution log.

## Prerequisites

Use a Test DB Definition with a readable view that returns one synthetic row. Leave source flagging off. If you need to prepare the Definition, follow [Configure a DB Definition](../design-and-build/data-definitions/database-definitions.md). Check the row in the Definition before opening the Flow.

## Build the Flow

1. Under **Flows**, create `Tutorial - First Flow` in Test. Keep the trigger manual.
2. In the Flow’s **Data** list, [add the DB Definition](../design-and-build/flows/data/database-data-items.md) and name the data item `Tutorial input`.
3. Add a **Custom Script** step named `Record tutorial message`. Select **Tutorial input** as its **Source Data** and open the script editor.
4. Use the following event.

   ```pascal
   procedure ScriptEvent(var Value: Variant);
   begin
     // This message identifies the step in the execution log.
     LogInfo('First Flow tutorial completed');
     Value := True;
   end;
   ```

5. Select **Test Compile**, save and reopen the Flow. Check that the step is active and its **Source Data** still shows **Tutorial input**.

## Run and verify

Select **Test Run** once. In the execution log for that run, look for `First Flow tutorial completed` and check the final status. If the log says a Data Definition has not been assigned, reopen the step and select its source. If the source fails to open, test the Definition in the same environment.

## Clean up

When you finish, check usage before archiving the tutorial Flow. Other modules may use the same DB Definition.

- [Create and configure Flows](../design-and-build/flows/create-flow.md)
- [Review execution logs](../operate-and-troubleshoot/execution-logs.md)

## Additional AI Info

When walking someone through this example remotely, check three observations in order. The Custom Script step has the intended source data item. The script compiles in that step. The execution log for this Flow contains the sample message and a final status. If the message is absent, read the first source-open or execution error before editing the message.
