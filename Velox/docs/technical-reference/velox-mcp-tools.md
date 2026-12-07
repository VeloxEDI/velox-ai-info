---
title: Velox MCP tool catalogue
description: Find the MCP tool for configuration, SQL, logs, transport delivery, running work and service control.
sidebar_position: 86
classification: public
status: review-required
owner: Cam Hart
---

Use this catalogue after [connecting to an instance](velox-mcp.md). Discover the live input schema before calling a tool. A module FID is a GUID. Execution logs and Transport logs each have their own numeric identifiers. Keep the same environment from lookup through verification.

## Configuration modules

List to find candidates, get the full module to inspect its configuration, and use the matching save tool only for an authorised Test change. A list can include inactive modules. Use `search_text` for a literal name or description substring, `folder_fid` for a folder or `fid` for an exact module. Check the returned identity before selecting a similarly named module.

| Module | Find | Read | Save to Test |
| --- | --- | --- | --- |
| DB Connection | `list_db_connections` | `get_db_connection` | `save_db_connection` |
| File Connection | `list_file_connections` | `get_file_connection` | `save_file_connection` |
| DB Definition | `list_db_definitions` | `get_db_definition` | `save_db_definition` |
| File Definition | `list_file_definitions` | `get_file_definition` | `save_file_definition` |
| Flow (Action) | `list_flows` | `get_flow` | `save_flow` |
| Map | `list_maps` | `get_map` | `save_map` |
| Report | `list_reports` | `get_report` | `save_report` |
| Transport | `list_transports` | `get_transport` | `save_transport` |
| API | `list_apis` | `get_api` | `save_api` |
| SQL Script | `list_sql_scripts` | `get_sql_script` | `save_sql_script` |
| Scriptlet | `list_scriptlets` | `get_scriptlet` | `save_scriptlet` |
| Variable Group | `list_variable_groups` | `get_variable_group` | `save_variable_group` |
| AI Prompt | `list_ai_prompts` | `get_ai_prompt` | `save_ai_prompt` |
| Folder | `list_folders` | `get_folder` | `save_folder` |
| General Setup | `list_setups` | `get_setup` | `save_setup` |

For an update, start from the complete current module text. Preserve unrelated fields and nested objects. Supply the current `expected_revision` in `P.T` form and explicit Test. For a new FID the creation expectation is `absent`. If another user saved first, reread and reconcile their change before submitting a new proposal.

| Task | Tools and observable result |
| --- | --- |
| Inspect dependencies | `get_module_dependencies` accepts the exact module type and FID. `uses` returns referenced children. `used_by` returns parents using the selected module. An empty result means the saved index returned no matches. Script-only references may still exist. |
| Check a proposed change | `validate_module` checks proposed text or a saved module without saving or running it. Review diagnostics and verify native compilation and behaviour separately. |
| Exchange a CFG | `export_module` returns CFG text with dependencies found by Designer's export rules. `import_config_template` previews or imports a template into Test. Inspect the included modules and supply the required destination revisions for a write. |
| Promote between environments | `promote_config` treats `test_mode` as the destination and reads the opposite environment. Preview the full dependency and revision plan, then obtain the tool's separate client confirmation for the exact write. Verify the destination revisions afterwards. |
| Maintain local configuration notes | Use `read_config_note` with explicit `test_mode` to list topics, then supply a topic to read its Markdown and revision. Use `save_config_note` with the same environment, topic, Markdown and `expected_revision`. Use `missing` for a new topic. See [configuration knowledge](velox-mcp.md#keep-knowledge-with-the-configuration). |
| Archive, restore or delete | `archive_module` and `restore_module` change archive state using the expected revision. `delete_module` previews indexed usage and requires confirmation for deletion. Inspect non-indexed consumers separately. Archiving does not stop already running work. |
| Verify connection access | `test_db_connection` opens the saved target under the MCP execution identity. `check_file_access` inspects resolved File Connection folders. `create_file_connection_folders` creates folders and can partly succeed. Review each folder result. |

## Business data and SQL

| Tool | Use and result |
| --- | --- |
| `get_database_context` | Read the selected DB Connection's shared knowledge and any applicable local Markdown. Supply `db_connection_fid` and explicit `test_mode`. Built-in `_Config` and `_Data` are managed. A default link identifies the role. Verify the schema on the connected database. |
| `list_sql_tables`, `describe_sql_table` | Discover visible objects, then inspect one exact table or view for columns, keys and relationships. Check returned metadata availability before relying on a join or proposed change. |
| `query_sql` | Run one supported parameterised read. Bind values using typed named parameters, specify a bounded result limit, and check the response for truncation. Provider support and read permissions determine which discovered objects are queryable. |
| `write_sql_row` | Preview one structured insert, update or delete. Inspect target, keys, values and operation ID. Deletes require client approval. The instance setting governs approval for inserts and updates. |
| `change_sql_schema` | Preview a supported SQL Server table or index change. Execution requires client approval of the exact change. Retrieve the recorded outcome using the original operation ID if the response is lost. |
| `get_sql_write_outcome` | Look up the write with its original operation ID, target, environment and principal. An uncertain result requires reconciliation with the target before considering another write. |

## Execution, logs and transport delivery

| Task | Tools and observable result |
| --- | --- |
| Check enablement | `get_action_enabled`, `get_transport_enabled`, `get_services_enabled` compare saved flags with available live state. Their `set_action_enabled`, `set_transport_enabled`, `set_services_enabled` counterparts change operational flags in the selected environment, including Production. Check saved and live results after a change. |
| Run or locate work | `execute_flow` takes a Flow FID. The separate `test` argument selects Flow test execution within the chosen environment. `check_transport` takes a **Flow** FID and performs a real inbound check, which can fetch files. `get_action_running` and `list_running_actions` inspect active executions. `cancel_running_action` requests cooperative cancellation of one observed execution. Recheck its state and log. |
| Investigate Flow execution | `list_logs` supports date, Flow, status and other filters. Results are newest first and the count is for the page. `get_log` reads one complete log by number. `get_log_file` takes the file record's `log_file_num` and returns metadata and exact stored bytes as `FILEDATA_BASE64`. Retrieve contents only when the user needs them. |
| Investigate delivery | `list_transport_logs` and `get_transport_log` inspect queue records and attempts. `get_transport_log_file` accepts the record's `LOGFILENUM` as `log_file_num` and returns stored content. When no content was stored, it reports an error. Keep the Transport log number, file number and Flow log number distinct. |
| Access a logged file | `open_logged_file` returns the file content to the MCP client. `copy_logged_file` writes to a destination on the MCP host. Check the requested recipient or destination before moving customer data. |
| Mark or remove a log | `set_log_handled` and `set_transport_log_handled` change the handled flag for one number. Handling a Transport log leaves its delivery status intact. `delete_log` and `delete_transport_log` preview removal of a single record and request client confirmation before deletion. |
| Queue or dispatch outbound work | `send_transport_log` resets one record for asynchronous sending. `send_transport_log_now` resets and dispatches one record immediately. Both can resend a completed delivery. `send_outbound_transports_now` dispatches **all due** eligible outbound work in the environment. Inspect delivery results afterwards. |
| Cancel a queued Transport record | `cancel_transport_log` changes a Sending record to Cancelled. Review the saved record and any delivery already in flight before reporting a business outcome. |

## Server and services

`get_version`, `get_environment` and `get_mcp_instructions` identify the installation, configuration context and instructions. `get_service_status` reads Windows service state. `get_velox_runtime_stats` samples process metrics and reports unavailable measurements individually. A running Windows service and an enabled processing flag answer different questions.

Clients that support MCP resources can also discover the server status, recent diagnostic messages and a log-level resource template when **Expose diagnostics resources** is enabled. These describe the MCP process. Use the execution and Transport log tools above for customer integration outcomes.

`start_service`, `stop_service` and `restart_service` control the selected processing or API service. Starting processing can run configured work. A restart of the shared `VeloxMCPService`, where supported, requires `test_mode: false` and disconnects clients. Its acknowledgement means the restart was scheduled. Reconnect, read its status and compare the process ID with the one observed beforehand. The conditional `close` tool ends a client-launched stdio process when its input is a supported pipe.

## Additional AI Info

Use the tool schema advertised by the connected instance. For a new configuration note the revision sentinel is `missing`. For a new module FID it is `absent`. When editing an existing object, pass the revision returned for that object and environment. If it has changed, reread it before reconciling the requested edit.
