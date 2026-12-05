---
title: "SaveData"
description: "Controls whether the map performs its normal final destination save."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - flags
  - persistence-gate
---

```Delphi
SaveData: Boolean
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  SaveData := False;
  Value := SaveData;
end;
```

### Usage

`SaveData` controls whether the map performs its normal final destination save.

Set it to `False` to skip the final destination write for this mapping. The standalone **Test Map** already skips that write. A Flow Test Run can reach it, so use an isolated destination for files and other external effects.

It cannot undo explicit SQL, file, HTTP or other effects already performed, and it is not a transaction rollback. Access outside a map context is unsupported.

### Additional Technical Info
`SaveData` is a live mutable scripting flag/reference. Assignment writes directly through the bound pointer; it does not create an isolated local value.

| Property | Detail |
|---|---|
| Runtime binding | Current `TvxMap.FSaveData` |
| Reset/default | `TvxMap.Reset` assigns `True` before mapping. |
| Thread safety | Direct mutable state; not for asynchronous/concurrent mutation |

**Executable effect**

At the end of mapping, Velox calls `Dest.SaveData` when the worker has no pending cancellation, `SaveData` is true, the log is successful and `MapTest` is false. A successful log alone does not establish that the destination was saved.

**Context and lifecycle**

The pointer is assigned only for a `TvxCustomMapItem`. Setting false skips the normal final destination save for the map.

The owner controls lifetime. Scripts must not retain an address/reference beyond the current context. Later reset or processing stages can overwrite the value.

**Cautions**

It cannot undo explicit SQL, file, HTTP or other side effects already performed, and it is not a transaction rollback. Access outside map context is unsupported. A false value can silently discard in-memory mapped output, so log the deliberate reason.

Check the destination after the Flow completes. For a database target, a successful write can still be rolled back when the Flow finishes.

**Related entry**

- [`Flags`](../Flags.md) compares bindings, defaults and proven consumers for the complete group.

**External references**

- This entry is a Velox pointer binding rather than a wrapped Delphi/FPC core function; current product source and the consuming workflow are the behavioural contract.

<small>Created 2026-07-15</small>
