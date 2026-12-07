---
title: fetNone
description: "Identify the none file event."
sidebar_position: 56
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, none, default, logging]
---

```Delphi
fetNone = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the event on the file connection for this operation.
  Value := False;
  if FileCon <> nil then
    Value := FileCon.FileEvent = fetNone;
end;
```

### Usage

Use `fetNone` to check whether a file has a lifecycle event. A file connection can have this value before an operation sets an event.

### Additional Technical Info

Compare all file event labels in [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md). Use the dedicated [read](../../Functions/Logging/LogFileRead.md), [write](../../Functions/Logging/LogFileWrite.md) and [download](../../Functions/Logging/LogFileDownload.md) procedures to record those operations.

### Additional AI Info

Choose `fetNone` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-07-15</small>
