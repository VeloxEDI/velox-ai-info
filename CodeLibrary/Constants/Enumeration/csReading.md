---
title: csReading
description: "Marks the component-stream phase in which property values are being read, normally while csLoading is also set."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, component-state, reading, properties, streaming]
---

```Delphi
csReading = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  State: TComponentState;
begin
  // CsReading marks the component-stream phase in which property values are being read, normally while csLoading is also set.
  State := [];
  Value := csReading in State;
end;
```

### Usage

`csReading` marks the component-stream phase in which property values are being read, normally while csLoading is also set.

### Additional Technical Info

`csReading` is member ordinal 1 of the component-state element enumeration used by [`TComponentState`](../../Types/Sets/TComponentState.md). It reports the active property-reading phase of Velox component streaming and normally appears together with `csLoading`.

Property setters can run while sibling properties and referenced components are incomplete. Velox/product code uses this flag with `csLoading` to suppress premature processing in connection, file and action components.

This does not mean a file, dataset or network response is being read for business processing. It describes framework property deserialization only. Scripts cannot set it and should not use it as a concurrency guard.

### Additional AI Info

For a worked use of `csReading` inside another operation, see the example for [TComponentState](../../Types/Sets/TComponentState.md).

<small>Created 2026-07-15</small>
