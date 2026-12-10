---
title: "Validate and recover after an upgrade"
description: "Verify Velox configuration, services, Flows and delivery after an upgrade and make a controlled recovery decision."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [post-upgrade validation, Velox recovery, rollback]
---

After upgrading, start the services, run a known Test Flow and compare its output with the expected result. Check for queued deliveries before restoring automatic work.

## Validation sequence

1. Confirm expected binaries, version/bitness and ProgramData assets.
2. Open Designer with the intended connection key and confirm the test/production context, General Setup and module tree load without conversion errors.
3. Confirm VxConfig/VxData access, representative DB/File Connections and required schemas/templates.
4. Confirm Velox Service and API Service process/status communication. Restart the API Service after endpoint configuration changes.
5. Run a controlled non-destructive Flow. Inspect its final Flow Log, database/file/report output and any linked Flow result.
6. If the Flow creates outbound work, follow the linked Transport record. A new Sending record can have zero attempts. Check the final Transport outcome and any receiver acknowledgement the integration requires.
7. For a staged Test release, confirm Designer is using the candidate executable and [resolved Test resource folders](../plan/runtime-folders.md#locate-files-for-an-isolated-test-candidate). Check schedules, file monitors or REST only if they are part of this deployment.
8. Re-enable triggers/traffic gradually and monitor errors, queue growth, latency and external acknowledgements.

## Recovery decision

| Condition | Action |
| --- | --- |
| Documentation/UI issue with healthy processing | Record and correct the documented path; do not roll back product state solely for a wording issue |
| Isolated configuration incompatibility with a reversible correction | Restore the reviewed module/configuration value, reload/restart the affected runtime and repeat the focused test |
| Database schema/update failure | Stop services and use the database-owner-approved restoration plan before writes continue |
| Binary/runtime incompatibility | Stop services, restore the previous approved package and matching database/runtime state |
| Uncertain partial processing | Preserve logs/files/database evidence and reconcile side effects before rerunning or restoring |

After recovery, repeat the checks above. Record the restore point, which jobs ran during the upgrade and when processing resumed.
