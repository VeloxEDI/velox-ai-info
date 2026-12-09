---
title: TvxFileEventType
description: "Identifies the file event to record or read on a File Connection."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, enumeration, file, event, audit, logging, importer]
---

```Delphi
TvxFileEventType = (fetNone, fetRead, fetWrite, fetDownload, fetAudit, fetError, fetIssue, fetTemp, fetTransport, fetDelete)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Identify a read in the file connection for this operation.
  Value := False;
  if FileCon <> nil then
    Value := FileCon.FileEvent = fetRead;
end;
```

### Usage

Pass a named event to [LogFileEvent](../../Functions/Logging/LogFileEvent.md) or compare it with [FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md). Each name identifies the same operation when recording and reading an event.

| Script value | Operation |
| --- | --- |
| [fetNone](../../Constants/Enumeration/fetNone.md) | None |
| [fetRead](../../Constants/Enumeration/fetRead.md) | Read |
| [fetWrite](../../Constants/Enumeration/fetWrite.md) | Write |
| [fetDownload](../../Constants/Enumeration/fetDownload.md) | Download |
| [fetAudit](../../Constants/Enumeration/fetAudit.md) | Audit |
| [fetError](../../Constants/Enumeration/fetError.md) | Error |
| [fetIssue](../../Constants/Enumeration/fetIssue.md) | Issue |
| [fetTemp](../../Constants/Enumeration/fetTemp.md) | Temp |
| [fetTransport](../../Constants/Enumeration/fetTransport.md) | Transport |
| [fetDelete](../../Constants/Enumeration/fetDelete.md) | Delete |

### Additional Technical Info

For a read, write or download, use [LogFileRead](../../Functions/Logging/LogFileRead.md), [LogFileWrite](../../Functions/Logging/LogFileWrite.md) or [LogFileDownload](../../Functions/Logging/LogFileDownload.md). Deleting a saved Test log can also delete files recorded as writes.

### Additional AI Info

Use named constants such as `fetDownload` in scripts. When an input supplies a numeric event code, verify it against the declaration above before using it in a comparison or log entry.

<small>Created 2026-07-15</small>
