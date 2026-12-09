---
title: LinkedActionFID
description: "Read or set the GUID of the linked Flow."
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - classes
  - flow
---

```Delphi
property LinkedActionFID: TGuid read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Show which Flow is linked to the current action.
  Value := GUIDToStringNoBraces(Action.LinkedActionFID);
end;
```

### Usage

Read `Action.LinkedActionFID` for the linked Flow identifier. Assign a `TGuid` when the script needs to change that link.

### Additional Technical Info

Use [GetActionFID](../../../../Functions/Velox/GetActionFID.md) to resolve a named Flow. Use [ExecuteFlow](../Methods/ExecuteFlow.md) when the task is to run one explicitly.

### Additional AI Info

Keep the identifier as a GUID when passing it to another Velox call. Convert it to text for a log or display field.

<small>Created 2026-07-15</small>
