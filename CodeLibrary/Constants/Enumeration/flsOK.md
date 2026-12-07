---
title: flsOK
description: Represents successful informational completion and is the only StatusType for which TvxLog.IsSuccess returns true.
sidebar_position: 73
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, log, status, success, ok, reset]
---

```Delphi
flsOK = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Compare the status of the current action log.
  Value := False;
  if Action = nil then Exit;
  if Action.Log = nil then Exit;
  Value := Action.Log.StatusType = flsOK;
end;
```

### Usage

`flsOK` represents successful informational completion and is the only StatusType for which TvxLog.IsSuccess returns true.

### Additional Technical Info

`flsOK` is ordinal 1 of [`TvxLogStatusType`](../../Types/Enumerations/TvxLogStatusType.md), displayed as `Successful`. Fresh/reset logs use OK, and `TvxLog.IsSuccess` is true only when the retained StatusType equals this member.

OK is included in the default save set but excluded from the default notification set. File routing groups it into the audit directory. Informational log lines do not necessarily change overall status back to OK.

The normal setter can promote only NotSet to OK; it cannot lower Warning or any later member. However, passing OK always sets the separate Boolean `Log.Status=True` even when the enum update is rejected. A retained Error/Test/Highlight can therefore coexist with Boolean success after an attempted OK assignment. Use the owning Reset/ResetStatusToSuccess operation when a real retry reset is intended.

Successful status does not guarantee external delivery, acknowledgement, transaction commit or absence of warnings outside the current log scope. Check the relevant module/transport result and durable evidence. Do not compare ordinals to decide that a value above OK is “more successful” or “more severe.”

### Additional AI Info

Choose `flsOK` by the meaning of its [TvxLogStatusType](../../Types/Enumerations/TvxLogStatusType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxLog.StatusType](../../Classes/Modules/TvxLog/Properties/StatusType.md), [TvxLog.RowStatusType](../../Classes/Modules/TvxLog/Properties/RowStatusType.md).

<small>Created 2026-07-15</small>
