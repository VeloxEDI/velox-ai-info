---
title: FileEvent
description: "Read or set the file event on a File Connection."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, file-connection, file-event, enumeration, defect]
---

```Delphi
property FileEvent: TvxFileEventType read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check whether the connection currently represents a download.
  Value := FileCon.FileEvent = fetDownload;
end;
```

### Usage

Read `FileEvent` when a script needs to distinguish the connection’s current file operation. Assign a [file event](../../../../Types/Enumerations/TvxFileEventType.md) by name when changing the marker.

### Additional Technical Info

The property records the event type on the connection. Use [LogFileEvent](../../../../Functions/Logging/LogFileEvent.md) to record a path and event in the Flow log.

### Additional AI Info

Compare the property with the named event, including `fetDownload` for a download. Select an event from the completed operation.

<small>Created 2026-07-15</small>
