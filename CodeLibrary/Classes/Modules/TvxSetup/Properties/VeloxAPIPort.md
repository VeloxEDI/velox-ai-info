---
title: VeloxAPIPort
description: "Returns the port configured for the current API environment."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, setup, api, port]
---

```Delphi
property VeloxAPIPort: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Returns the port configured for the current API environment.
  if Setup <> nil then
    Value := Setup.VeloxAPIPort
  else
    Value := 0;
end;
```

### Usage

`VeloxAPIPort` is read-only. Returns the port configured for the current API environment. Change API settings in Velox Manager under **API Service**.

### Additional Technical Info

A zero value means there is no configured listener. Check the assigned port in Manager. The service requires an available port between 1 and 65535.

### Additional AI Info

Read [Setup](../../../../Variables/Config/Setup.md) before using `Setup.VeloxAPIPort`. Use the actual Test or Production value. Check the running listener separately after a change.

<small>Created 2026-07-15</small>
