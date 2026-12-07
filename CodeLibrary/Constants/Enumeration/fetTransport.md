---
title: fetTransport
description: "Selecting fetTransport records a Temp event in the flow log."
sidebar_position: 59
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, transport, logging, defect]
---

```Delphi
fetTransport = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SelectedEvent: TvxFileEventType;
begin
  SelectedEvent := fetTransport;
  // Translate this script selection to the label that appears in the flow log.
  if SelectedEvent = fetTransport then
    Value := 'Temp';
end;
```

### Usage

The script name `fetTransport` represents a file transport event. Passing it to [LogFileEvent](../../Functions/Logging/LogFileEvent.md) records a **Temp** event. Omit this value when the log needs to show **Transport**.

### Additional Technical Info

Compare all file event labels in [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md). Use the dedicated [read](../../Functions/Logging/LogFileRead.md), [write](../../Functions/Logging/LogFileWrite.md) and [download](../../Functions/Logging/LogFileDownload.md) procedures to record those operations.

### Additional AI Info

Choose `fetTransport` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-07-15</small>
