---
title: csWriting
description: "Marks the component-stream phase in which the framework is writing property values."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, component-state, writing, properties, streaming]
---

```Delphi
csWriting = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  State: TComponentState;
begin
  // CsWriting marks the component-stream phase in which the framework is writing property values.
  State := [];
  Value := csWriting in State;
end;
```

### Usage

`csWriting` marks the component-stream phase in which the framework is writing property values.

### Additional Technical Info

`csWriting` is member ordinal 2 of the component-state element enumeration used by [`TComponentState`](../../Types/Sets/TComponentState.md). It reports that component streaming framework is writing published property values.

Code reached during this phase should avoid unrelated mutations or I/O that would make serialization re-entrant or inconsistent. Current Velox action code uses `csWriting`, `csReading` and `csLoading` together to defer state-sensitive work.

The flag does not mean an ordinary file, stream, database or HTTP body is being written. It is framework-controlled, read-only and transient.

### Additional AI Info

When choosing a companion entry for `csWriting`, consider [TComponentState](../../Types/Sets/TComponentState.md) — tComponentState reports the active loading, streaming, destruction and design-time flags of a component.

<small>Created 2026-07-15</small>
