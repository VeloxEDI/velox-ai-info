---
title: fetRead
description: "Identify the read file event."
sidebar_position: 57
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, read, logging, audit]
---

```Delphi
fetRead = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the event on the file connection for this operation.
  Value := False;
  if FileCon <> nil then
    Value := FileCon.FileEvent = fetRead;
end;
```

### Usage

Use `fetRead` when a script needs to recognise a file read. To add a read to the flow log, call [LogFileRead](../../Functions/Logging/LogFileRead.md) after the read succeeds.

### Additional Technical Info

Compare all file event labels in [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md). Use the dedicated [read](../../Functions/Logging/LogFileRead.md), [write](../../Functions/Logging/LogFileWrite.md) and [download](../../Functions/Logging/LogFileDownload.md) procedures to record those operations.

### Additional AI Info

Choose `fetRead` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-07-15</small>
