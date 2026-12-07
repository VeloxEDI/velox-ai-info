---
title: fetError
description: "Selecting fetError records a Audit event in the flow log."
sidebar_position: 54
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, file, event, error, logging, defect]
---

```Delphi
fetError = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SelectedEvent: TvxFileEventType;
begin
  SelectedEvent := fetError;
  // Translate this script selection to the label that appears in the flow log.
  if SelectedEvent = fetError then
    Value := 'Audit';
end;
```

### Usage

The script name `fetError` represents a file error event. Passing it to [LogFileEvent](../../Functions/Logging/LogFileEvent.md) records a **Audit** event. Omit this value when the log needs to show **Error**.

### Additional Technical Info

Compare all file event labels in [TvxFileEventType](../../Types/Enumerations/TvxFileEventType.md). Use the dedicated [read](../../Functions/Logging/LogFileRead.md), [write](../../Functions/Logging/LogFileWrite.md) and [download](../../Functions/Logging/LogFileDownload.md) procedures to record those operations.

<small>Created 2026-07-15</small>
