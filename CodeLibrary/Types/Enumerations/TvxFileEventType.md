---
title: TvxFileEventType
description: "Choose a file lifecycle event and check which label appears in the log."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, enumeration, file, event, audit, logging, importer]
---

```Delphi
TvxFileEventType = (fetNone, fetRead, fetWrite, fetAudit, fetError, fetIssue, fetTemp, fetTransport, fetDelete)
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

Use `TvxFileEventType` to read a file connection’s `FileEvent` or to select an event for [LogFileEvent](../../Functions/Logging/LogFileEvent.md). The following table gives the label that Velox records for each script value.

| Script value | Recorded event |
| --- | --- |
| [fetNone](../../Constants/Enumeration/fetNone.md) | None |
| [fetRead](../../Constants/Enumeration/fetRead.md) | Read |
| [fetWrite](../../Constants/Enumeration/fetWrite.md) | Write |
| [fetAudit](../../Constants/Enumeration/fetAudit.md) | Download |
| [fetError](../../Constants/Enumeration/fetError.md) | Audit |
| [fetIssue](../../Constants/Enumeration/fetIssue.md) | Error |
| [fetTemp](../../Constants/Enumeration/fetTemp.md) | Issue |
| [fetTransport](../../Constants/Enumeration/fetTransport.md) | Temp |
| [fetDelete](../../Constants/Enumeration/fetDelete.md) | Transport |

### Additional Technical Info

For a read, write or download, use [LogFileRead](../../Functions/Logging/LogFileRead.md), [LogFileWrite](../../Functions/Logging/LogFileWrite.md) or [LogFileDownload](../../Functions/Logging/LogFileDownload.md). Deleting a saved Test log can also delete files recorded as writes.

### Additional AI Info

For a real script declaration that uses `TvxFileEventType`, start with [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
