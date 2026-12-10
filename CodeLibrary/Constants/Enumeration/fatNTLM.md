---
title: fatNTLM
description: Identifies the legacy NTLM authentication setting in a Velox script.
sidebar_position: 210
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, authentication, ntlm, windows]
---

```Delphi
fatNTLM = 8
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Return True if the HTTP client has the legacy NTLM setting.
  Value := Http.AuthType = fatNTLM;
end;
```

### Usage

Compare an authentication value with `fatNTLM` when you need to recognize the legacy NTLM setting. Choose [`fatWindows`](fatWindows.md) when configuring Windows authentication for a request.

### Additional Technical Info

`fatNTLM` has ordinal 8 in [`TvxAuthType`](../../Types/Enumerations/TvxAuthType.md). The Windows authentication setting, `fatWindows`, has ordinal 7.

### Additional AI Info

For a request that needs NTLM, set [`Http.AuthType`](../../Classes/HTTP/TvxHTTP/Properties/AuthType.md) to `fatWindows`. To recognize either value in a stored setting, compare it with both names.

<small>Created 2026-12-09</small>
