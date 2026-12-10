---
title: "File read, write and post-processing behaviour"
description: "Understand File Connection audit, Transport, error, issue, duplicate and temporary folders."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [audit folder, error folder, Transport folder, file lifecycle]
---

Choose where the source file goes after a successful run, a duplicate, an issue or an error. Find the file there before deciding whether to run it again.

## Technical reference

| Property | Default | Purpose and runtime consequence |
| --- | --- | --- |
| `AuditDir` | `<DEFAULTDIR>\AUDIT\` | Destination for successfully audited source files |
| `TransportDir` | `<DEFAULTDIR>\TRANSPORT\` | Staging/destination for files registered for outbound delivery; not created by the standard directory check |
| `ErrorDir` | `<DEFAULTDIR>\ERROR\` | Destination for errored files |
| `IssueDir` | `<DEFAULTDIR>\ISSUE\` | Destination for files requiring issue handling |
| `DuplicateDir` | `<DEFAULTDIR>\DUPLICATE\` | Destination for duplicate files |
| `TempDir` | main folder plus `TEMP\` | Temporary processing location |

Check the file’s location after the Flow finishes. A file sent to the Transport folder skips the Audit move. After a failure, look in the configured Error folder as well as the input folder before retrying.

Create and permission every directory explicitly. `CheckDirectories` creates main, audit, issue, error, duplicate and temp folders but intentionally does not create the Transport folder by default.

After a test, verify both the Flow status and physical file location. Recovery must account for database side effects and any outbound queue item before moving a file back for reprocessing.
