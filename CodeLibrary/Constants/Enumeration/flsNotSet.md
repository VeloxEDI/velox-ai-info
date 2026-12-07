---
title: flsNotSet
description: Represents the zero status sentinel, but normal StatusType assignment cannot lower any existing value to it because the setter requires a strict ordinal increase.
sidebar_position: 72
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, log, status, sentinel, not-set, reset]
---

```Delphi
flsNotSet = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Compare the status of the current action log.
  Value := False;
  if Action = nil then Exit;
  if Action.Log = nil then Exit;
  Value := Action.Log.StatusType = flsNotSet;
end;
```

### Usage

`flsNotSet` represents the zero status sentinel, but normal StatusType assignment cannot lower any existing value to it because the setter requires a strict ordinal increase.

### Additional Technical Info

`flsNotSet` is ordinal 0 of [`TvxLogStatusType`](../../Types/Enumerations/TvxLogStatusType.md), displayed as `Not Set` and mapped to the Admin email class. It is a sentinel for missing/uninitialized classification, but normal fresh/reset logs use [`flsOK`](flsOK.md), not NotSet.

`TvxLog.SetStatusType` updates the enum only when the incoming ordinal is strictly greater than the current one. Because nothing is less than 0, assigning `StatusType := flsNotSet` through that setter is always a no-op. Native reset code can assign internal fields directly; `IsCancelled := False` also directly forces NotSet before sending OK through the setter as a special reset hack.

NotSet is excluded from default save/send status sets. Static mapping labels it Admin, but whether any notification occurs still depends on the owning save/send path and configured address.

Do not use this constant as a general “clear status” operation. Use the owning reset API/lifecycle, which also resets Boolean Status, header/row snapshots and other log state as designed. Persisting NotSet should prompt provenance review rather than being treated as successful completion.

### Additional AI Info

Choose `flsNotSet` by the meaning of its [TvxLogStatusType](../../Types/Enumerations/TvxLogStatusType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxLog.StatusType](../../Classes/Modules/TvxLog/Properties/StatusType.md), [TvxLog.RowStatusType](../../Classes/Modules/TvxLog/Properties/RowStatusType.md).

<small>Created 2026-07-15</small>
