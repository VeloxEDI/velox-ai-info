---
title: flsTest
description: Labels test-only log content but has ordinal 7, so manual overall-status assignment can block later Error and normal outcomes.
sidebar_position: 74
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, log, status, test, ordinal, quirk]
---

```Delphi
flsTest = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Compare the status of the current action log.
  Value := False;
  if Action = nil then Exit;
  if Action.Log = nil then Exit;
  Value := Action.Log.StatusType = flsTest;
end;
```

### Usage

`flsTest` labels test-only log content but has ordinal 7, so manual overall-status assignment can block later Error and normal outcomes.

### Additional Technical Info

`flsTest` is ordinal 7 of [`TvxLogStatusType`](../../Types/Enumerations/TvxLogStatusType.md), displayed as `Test`. Source comments describe it as being for log lines, and the common MessageLog level switch deliberately does not promote Test to the overall log status.

Manual overall assignment is hazardous: the setter retains the numerically greatest ordinal, so Test prevents later Error(6) or any ordinary outcome from replacing StatusType. A later Error still sets Boolean `Log.Status=False`, leaving the enum as Test. Use the intended test-log helper/context rather than assigning the overall status.

Default save and notification sets exclude Test. The static email table maps it to Admin, but common `GetEmailForType` case statements omit Test and may return an empty/default result. Test execution state and this enum are also different concepts: a log can carry a Test line without its completion outcome becoming flsTest.

Test mode does not automatically make external side effects safe. Use dedicated test data/endpoints and understand cleanup, especially paths recorded as Write in persisted Test logs.

### Additional AI Info

Choose `flsTest` by the meaning of its [TvxLogStatusType](../../Types/Enumerations/TvxLogStatusType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxLog.StatusType](../../Classes/Modules/TvxLog/Properties/StatusType.md), [TvxLog.RowStatusType](../../Classes/Modules/TvxLog/Properties/RowStatusType.md).

<small>Created 2026-07-15</small>
