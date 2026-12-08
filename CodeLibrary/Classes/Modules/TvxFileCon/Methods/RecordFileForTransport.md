---
title: RecordFileForTransport
description: Appends the current filename and borrowed log-file reference to this FileCon's outbound transport list.
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, file-connection, transport, queue, ownership]
---

```Delphi
procedure RecordFileForTransport;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // RecordFileForTransport appends the current filename and borrowed log-file reference to this FileCon's outbound transport list.
  if FileCon <> nil then
    if FileCon.CurrentFileName <> '' then
    begin
      FileCon.RecordFileForTransport;
      Value := FileCon.TransportFiles.Count;
    end
    else
      Value := 0
  else
    Value := 0;
end;
```

### Usage

`RecordFileForTransport` appends the current filename and borrowed log-file reference to this FileCon's outbound transport list.

**Consumer behaviour**

For write events, the transport action iterates [`TransportFiles`](../Properties/TransportFiles.md), assigns each string back to CurrentFileName, resolves per-record tag data and creates a transport event using the corresponding object as `TvxLogFile`. The normal action clears the list at the end of its try block.

If an exception occurs before that clear, entries can remain. FileCon Reset itself does not clear the list. Manually added empty/duplicate/stale entries can therefore create missing, duplicate or unsafe transport/log associations.

### Additional Technical Info

`RecordFileForTransport` appends the current file to the in-memory list consumed when an outbound file transport action creates transport events.

- string value: current `CurrentFileName` exactly as stored;

**Ownership, side effects and errors**

This procedure queues only in memory; it does not move/upload/send or confirm delivery. Do not free, replace or manufacture the borrowed log object. Later transport effects are external and non-transactional.

**Related entries**

- [`TransportFiles`](../Properties/TransportFiles.md) — mutable list/ownership contract.
- [`CurrentFileName`](../Properties/CurrentFileName.md) and [`FileEvent`](../Properties/FileEvent.md) — path and write/read routing state.
- [`DoMoveToTransport`](../Properties/DoMoveToTransport.md) — separate staging-move latch, not queue registration.

### Additional AI Info

This records the current file for outbound processing. To report a completed delivery, trace the file into the Transport record and its send attempt. Check the receiver when business acceptance matters.

<small>Created 2026-07-15</small>
