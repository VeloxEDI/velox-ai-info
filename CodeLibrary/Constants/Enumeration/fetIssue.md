---
title: fetIssue
description: "Selecting fetIssue records a Error event in the flow log."
sidebar_position: 55
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, issue, logging, defect]
---

```Delphi
fetIssue = 5
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SelectedEvent: TvxFileEventType;
begin
  SelectedEvent := fetIssue;
  // Translate this script selection to the label that appears in the flow log.
  if SelectedEvent = fetIssue then
    Value := 'Error';
end;
```

### Usage

The script name `fetIssue` represents a file issue event. Passing it to [LogFileEvent](../../Functions/Logging/LogFileEvent.md) records a **Error** event. Omit this value when the log needs to show **Issue**.

### Additional Technical Info

Compare all file event labels in [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md). Use the dedicated [read](../../Functions/Logging/LogFileRead.md), [write](../../Functions/Logging/LogFileWrite.md) and [download](../../Functions/Logging/LogFileDownload.md) procedures to record those operations.

### Additional AI Info

Choose `fetIssue` by the meaning of its [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [LogFileEvent](../../Functions/Logging/LogFileEvent.md), [TvxFileCon.FileEvent](../../Classes/Modules/TvxFileCon/Properties/FileEvent.md).

<small>Created 2026-07-15</small>
