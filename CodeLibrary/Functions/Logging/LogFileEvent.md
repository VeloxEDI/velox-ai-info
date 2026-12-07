---
title: "LogFileEvent"
description: "Record a file read or write in the flow log."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - logging
  - file-audit
  - enumeration
  - defect
---

```Delphi
procedure LogFileEvent(
  const aFilePath: string;
  const aEvent: TvxFileEventType)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  InputFile: string;
begin
  InputFile := 'C:\Example\Inbound\status.txt';
  // Read the document first, then record the successful read in the flow log.
  Value := LoadFileToString(InputFile);
  LogFileEvent(InputFile, fetRead);
end;
```

### Usage

Use `LogFileEvent` when the script already has a file path and a read or write event to record. Pass the full path first and `fetRead` or `fetWrite` second. Call it after the operation succeeds so the log describes what happened. Use [LogFileRead](LogFileRead.md), [LogFileWrite](LogFileWrite.md) or [LogFileDownload](LogFileDownload.md) when the operation is known in advance.

### Additional Technical Info

Only `fetNone`, `fetRead` and `fetWrite` match their event labels. Other [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) values record a different event.

When a saved Test log is deleted, Velox can also delete files recorded as writes. Record only files created for that test as `fetWrite`. The flow log settings determine whether Velox saves the log.

### Additional AI Info

When choosing a companion entry for `LogFileEvent`, consider [LogFileRead](LogFileRead.md) — queues a Read file-audit record for a path in the current flow log without opening or verifying the file.

<small>Created 2026-07-15</small>
