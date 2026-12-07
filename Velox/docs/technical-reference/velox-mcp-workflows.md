---
title: Worked Velox MCP investigations
description: Follow a Flow, investigate a delivery, read business data and verify a Test configuration change using observable results.
sidebar_position: 87
classification: public
status: review-required
owner: Cam Hart
---

These examples use synthetic names and identifiers. They illustrate the arguments for individual tools. Obtain the real identifiers from the selected instance and check the [installed tool schema](velox-mcp.md) before use.

## Find which Definition a Flow uses

1. Identify the environment with `get_environment`. For a general configuration review, read the environment's current Config Git export when available. If the user requests live inspection, or you need saved revisions, use the live tools.
2. For an explicit Test lookup, call `list_flows` with the following arguments. Several Flows may match. Compare folder, name and FID before selecting one.

   ```json
   {"test_mode": true, "search_text": "Example Order Intake"}
   ```

3. Call `get_flow` with the selected FID in Test. Read the data items, each step's selected source and destination, and the Map or Transport referenced by that step. A Definition in the Flow's data list can exist while the action's selection is empty.
4. Use `get_module_dependencies` with the Flow's FID, exact returned module type and `direction: "uses"`. To assess the impact of changing the Definition, run it again for the Definition with `direction: "used_by"`. Inspect scripts for references the relationship index cannot resolve.
5. Return the chain from Flow to step to Map to Definition, with the environment and any missing binding. A result such as “the Map exists but the step has no selected source” gives the user a concrete issue to verify in Designer.

## Investigate a delivery reported missing

1. Obtain the environment, approximate time and an authorised file or transaction reference. Use `list_logs` for the relevant Flow. Continue paging when the first page does not cover the time window.
2. Read the matching execution with `get_log`. Identify whether processing reached its outbound step. Then use `list_transport_logs` and `get_transport_log` to check the queue record, attempts and last outcome. Read file contents only when needed for the investigation and authorised.
3. A successful Flow followed by a Sending Transport record shows that Velox queued the delivery. Sending covers both pending and active work. Compare attempt times and related logs. If the Transport reports completion, look for the receiver’s acknowledgement when the user needs proof of business acceptance.
4. If the client disconnected during a send, inspect the same Transport record and receiver state before considering another send. A single item and the complete due queue have different tools and effects. For a status enquiry, finish with the evidence found.

## Look up an order in VxData

1. Find the authorised DB Connection using `list_db_connections`. Call `get_database_context` with its FID and the explicit environment. For example, this is the **shape** of a Test request with a synthetic FID.

   ```json
   {"db_connection_fid": "11111111-2222-4333-8444-555555555555", "test_mode": true}
   ```

2. A `default-linked` result for `_Data` identifies the configured role. Inspect live table metadata with `describe_sql_table` before querying. If the profile is unknown, use discovery. If several profiles match, resolve the ambiguity before applying entity or status meanings. Check reported availability and freshness if context came from cache.
3. On a verified VxData SQL Server schema, an example `query_sql` statement for order headers is shown below. Bind the three values using the tool's typed `parameters` array and set a small `limit`. Use the customer's authorised application and partner scope.

   ```sql
   SELECT Num, OrderNo, Status, StatusNum
   FROM dbo.Order_Hdr
   WHERE AppNum = :app_num AND PartnerNum = :partner_num AND OrderNo = :order_no
   ORDER BY Num
   ```

   For this example, the `parameters` member of the tool arguments could contain the following synthetic values. Parameter names omit the SQL colon. Velox accepts the value as text and converts it according to `data_type`.

   ```json
   [
     {"name": "app_num", "data_type": "int64", "value": "10"},
     {"name": "partner_num", "data_type": "int64", "value": "20"},
     {"name": "order_no", "data_type": "string", "value": "EXAMPLE-1001"}
   ]
   ```

4. Keep the result at one header per row. Joining directly to lines or events repeats header values. Check the lookup appropriate to each status field before describing the business state. A matching order does not establish that a Flow ran or that a partner received it.

## Check whether a timed-out Flow is still running

1. Obtain the Flow FID and select the environment used for the original request. Call `get_action_running` with `fid` and an explicit `test_mode`.
2. If `is_running` is `true`, match the execution row to the request. Use the service, Flow FID, `execution_id` and `process_instance_id` from that row if cancellation of that execution is authorised.
3. If `is_running` is `null`, identify the service that failed to reply and repeat the read when it is available. Waiting work and standalone outbound deliveries are outside this tool’s execution list.
4. If all selected services replied and `is_running` is `false`, check the Flow log, any queued Transport and the destination before replaying the request. A completed Flow can still have a delivery pending.

## Prepare and verify a Test change

1. Identify the requested modules, intended behaviour and destination. For a deliverable the user will import, prepare a CFG using the authoring rules. For a live update, retrieve the current Test module and revision.
2. Validate the proposed module. A single-module save expects complete content. A package import expects the template and destination revision plan. Preview the package and examine the included modules, dependencies, folder placement and activation states.
3. After an authorised write, reread the saved Test objects. Open the affected Flow or Map, confirm the selected bindings, then run the applicable native **Test Compile**. A file check, successful import and successful compilation each verify a different stage.
4. If execution is authorised, confirm the Test connections and outbound destinations first. `execute_flow` has two independent flags. `test_mode` selects the environment and `test` selects Flow test execution. Files, notifications and external systems can still be affected. Verify the expected output and log.
5. Report the checks actually completed. Promotion is a separate operation with a destination, a preview of the dependency set, current revisions and explicit user approval. If any revision changed, reconcile it and preview again.

## Interpret an inconclusive response

| Observation | Next check |
| --- | --- |
| Running-action lookup returns no items and `complete: false` | Identify the unavailable service. Report that active work could not be ruled out. |
| The inbound check returned true but no file appeared | Read its saved log and check the Flow's **File Connection to Monitor** and **Transports to Monitor** settings in the same environment. |
| A Test save timed out | Reread the live module and revision. Inspect its log if the file mirror or Git export differs. A lost client response can follow a persisted database change. |
| A SQL write lost its response | Use `get_sql_write_outcome` with the original operation ID and scope. Investigate an unknown outcome before considering a fresh operation. |
| A service is running but a Flow is idle | Check live processing enablement, the Flow's saved enablement, trigger conditions and the selected environment. A process ID alone does not establish that the Flow should run. |
