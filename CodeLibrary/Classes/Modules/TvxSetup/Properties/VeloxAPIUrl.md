---
title: VeloxAPIUrl
description: "Returns the API base URL for the current environment."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, setup, api, url]
---

```Delphi
property VeloxAPIUrl: String read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Returns the API base URL for the current environment.
  if Setup <> nil then
    Value := Setup.VeloxAPIUrl
  else
    Value := '';
end;
```

### Usage

`VeloxAPIUrl` is read-only. Returns the API base URL for the current environment. Change API settings in Velox Manager under **API Service**.

### Additional Technical Info

The URL includes the scheme, host and port. It is empty when the listener is missing. For a loopback binding with the computer name as host, the URL uses the loopback IP. IPv6 addresses appear in brackets.

### Additional AI Info

Read [Setup](../../../../Variables/Config/Setup.md) before using `Setup.VeloxAPIUrl`. Use this address to identify the configured environment. Verify certificate trust and connectivity separately.

<small>Created 2026-07-15</small>
