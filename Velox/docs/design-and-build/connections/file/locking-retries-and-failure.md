---
title: "File locking, retries and failure handling"
description: "Configure File Connection wait behaviour and recover safely from locked, missing or misrouted files."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [file lock, WaitFor, retry, File Connection]
---

When another process has a file open, Velox waits up to 30 seconds by default for the lock to clear. A producer can release a file before it finishes a batch. Use a completion signal if your integration needs one.

## Failure boundaries

| Symptom | Safe interpretation and action |
| --- | --- |
| File remains locked | Ask the sender whether it has finished writing and closed the file. If it writes in stages, agree on a final rename or other completion signal before Velox starts reading. |
| No files match | Use the service account to open the folder. Compare an actual filename with **File Search Pattern** and check when the Flow last ran. |
| Duplicate/collision | Keep unique/safe naming enabled, inspect tag output and reconcile existing files before rerun. |
| File moved to Error | Inspect the Flow/file log and any database/output side effects before returning it to input. |
| Transport folder contains files without delivery | Inspect Transport Logs; file staging and outbound delivery are separate. |

## Safe recovery

1. Preserve the original file and relevant Flow/Transport identifiers.
2. Correct the producer, permissions, pattern or configuration in test.
3. Determine whether the Flow committed database/output side effects or created a Transport queue record.
4. Reprocess through the approved Flow or Transport retry path, not both automatically.
5. Verify final file location, Flow Log, output and Transport Log.
