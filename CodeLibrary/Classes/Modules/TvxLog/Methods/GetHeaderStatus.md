---
title: GetHeaderStatus
description: Returns the current temporary header-status ordinal and immediately resets only that header mirror to OK.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, execution-log, header-status, stateful]
---

```Delphi
function GetHeaderStatus: Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Read the current temporary header-status ordinal and immediately resets only that header mirror to OK.
  if Action <> nil then
    if Action.Log <> nil then
      Value := Action.Log.GetHeaderStatus
    else
      Value := -1
  else
    Value := -1;
end;
```

### Usage

`GetHeaderStatus` returns the current temporary header-status ordinal and immediately resets only that header mirror to OK.

### Additional Technical Info

`GetHeaderStatus` consumes the temporary status accumulated for a header/output group.

It returns `Ord(HeaderStatusType)`, then directly sets HeaderStatusType to `flsOK` (ordinal 1). It does not reset overall StatusType, RowStatusType, Boolean Status, messages or handled state.

Overall StatusType escalation mirrors into the header value only when a new overall ordinal is greater. Scripts can also assign HeaderStatusType directly. Reading the [`HeaderStatusType`](../Properties/HeaderStatusType.md) property is non-destructive; calling this method is destructive.

**Related entries**

- [`HeaderStatusType`](../Properties/HeaderStatusType.md) — non-destructive temporary property.
- [`GetRowStatus`](GetRowStatus.md) — independent row mirror.
- [`StatusType`](../Properties/StatusType.md) — non-consumed overall status.

### Additional AI Info

Resolve `GetHeaderStatus` on `TvxLog` before selecting the arguments and return type. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
