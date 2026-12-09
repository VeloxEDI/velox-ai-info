---
title: fetDownload
description: "Identifies a download file event."
sidebar_position: 208
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, download, logging]
---

```Delphi
fetDownload = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check the operation recorded on the current File Connection.
  Value := FileCon.FileEvent = fetDownload;
end;
```

### Usage

Use `fetDownload` to select or recognise a **Download** file event.

### Additional Technical Info

[LogFileEvent](../../Functions/Logging/LogFileEvent.md) records the path and event supplied by the script. Record the event after the corresponding file operation.

### Additional AI Info

Choose `fetDownload` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-12-09</small>
