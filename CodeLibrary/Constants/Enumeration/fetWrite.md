---
title: fetWrite
description: "Identify the write file event."
sidebar_position: 60
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, write, logging, test, deletion]
---

```Delphi
fetWrite = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the event on the file connection for this operation.
  Value := False;
  if FileCon <> nil then
    Value := FileCon.FileEvent = fetWrite;
end;
```

### Usage

Use `fetWrite` when a script needs to recognise a file write. To add a write to the flow log, use [LogFileWrite](../../Functions/Logging/LogFileWrite.md) after the write succeeds.

### Additional Technical Info

When you delete a saved Test log, Velox can also delete files recorded as writes. Record only files created for that test as writes. For the full list of file events, see [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md).

### Additional AI Info

Choose `fetWrite` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-07-15</small>
