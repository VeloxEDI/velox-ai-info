---
title: VeloxAPIDomain
description: "Returns the host selected in Velox Manager for this API environment."
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, setup, api, domain]
---

```Delphi
property VeloxAPIDomain: String read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Returns the host selected in Velox Manager for this API environment.
  if Setup <> nil then
    Value := Setup.VeloxAPIDomain
  else
    Value := '';
end;
```

### Usage

`VeloxAPIDomain` is read-only. Returns the host selected in Velox Manager for this API environment. Change API settings in Velox Manager under **API Service**.

### Additional Technical Info

Read the host without a scheme or port. The value is empty if the environment has no API listener. Use [VeloxAPIUrl](VeloxAPIUrl.md) when you need the full address.

### Additional AI Info

Read [Setup](../../../../Variables/Config/Setup.md) before using `Setup.VeloxAPIDomain`. Check the selected environment before comparing the host with the address in Manager.

<small>Created 2026-07-15</small>
