---
title: fetTemp
description: "Identifies a temp file event."
sidebar_position: 58
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, temporary, logging]
---

```Delphi
fetTemp = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check the operation recorded on the current File Connection.
  Value := FileCon.FileEvent = fetTemp;
end;
```

### Usage

Use `fetTemp` to select or recognise a **Temp** file event.

### Additional Technical Info

[LogFileEvent](../../Functions/Logging/LogFileEvent.md) records the path and event supplied by the script. Record the event after the corresponding file operation.

### Additional AI Info

Choose `fetTemp` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-07-15</small>
