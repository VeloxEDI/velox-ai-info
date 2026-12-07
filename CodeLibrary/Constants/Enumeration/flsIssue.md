---
title: flsIssue
description: Classifies a business or data issue, driving default persistence/notification and issue-folder routing without necessarily representing a system error.
sidebar_position: 71
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, log, status, issue, data-quality, routing]
---

```Delphi
flsIssue = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Compare the status of the current action log.
  Value := False;
  if Action = nil then Exit;
  if Action.Log = nil then Exit;
  Value := Action.Log.StatusType = flsIssue;
end;
```

### Usage

`flsIssue` classifies a business or data issue, driving default persistence/notification and issue-folder routing without necessarily representing a system error.

### Additional Technical Info

`flsIssue` is ordinal 3 of [`TvxLogStatusType`](../../Types/Enumerations/TvxLogStatusType.md), displayed as `Issue`. It normally represents a business/data-quality condition requiring attention rather than a Velox system failure.

Default action configuration saves and notifies Issue logs. File audit routing selects the issue directory. Endpoint behavior varies: one REST path treats Issue and Error as client-error responses, while another treats only Error that way, so StatusType alone does not define a universal HTTP result.

The normal setter accepts Issue only over NotSet, OK or Warning. Duplicate, Cancelled, Error, Test and Highlight remain because their ordinals are higher. Issue does not set Boolean `Log.Status` false; consumers must inspect the named enum/`IsIssue` rather than equating Boolean success with “no attention required.”

The constant creates no issue record or description and does not select a responsible party, remediation, retry or acknowledgement. Capture the affected transaction/field, rule, observed/expected value and safe recovery action in structured/log detail.

### Additional AI Info

Choose `flsIssue` by the meaning of its [TvxLogStatusType](../../Types/Enumerations/TvxLogStatusType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxLog.StatusType](../../Classes/Modules/TvxLog/Properties/StatusType.md), [TvxLog.RowStatusType](../../Classes/Modules/TvxLog/Properties/RowStatusType.md).

<small>Created 2026-07-15</small>
