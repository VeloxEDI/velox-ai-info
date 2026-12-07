---
title: EnableLogUserReporting
description: Gets or sets a global reporting flag that is stored and transferred but currently has no operational product consumer.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, setup, reporting, compatibility]
---

```Delphi
property EnableLogUserReporting: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Gets or sets a global reporting flag that is stored and transferred but currently has no operational product consumer.
  if Setup <> nil then
    Value := Setup.EnableLogUserReporting
  else
    Value := False;
end;
```

### Usage

`EnableLogUserReporting` gets or sets a global reporting flag that is stored and transferred but currently has no operational product consumer.

### Additional Technical Info

`EnableLogUserReporting` is a process-global Boolean setup field. New setup state defaults it to `False`.

The getter/setter lock Setup around the direct field operation. Transfer/reload copies the field and the General Setup screen can edit it.

Setting it therefore changes stored in-memory configuration but does not currently enable a user-reporting workflow, change log visibility, send a report or grant access.

Prefer read-only diagnostics in scripts and use governed setup administration if a durable value is required.

### Additional AI Info

Use `Setup.EnableLogUserReporting` with the `TvxSetup` receiver illustrated here. The example accesses it through [Setup](../../../../Variables/Config/Setup.md).

<small>Created 2026-07-15</small>
