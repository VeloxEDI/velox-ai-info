---
title: fatWindows
description: Selects Windows authentication with the configured username, password and optional domain.
sidebar_position: 51
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, authentication, windows, sspi, ntlm, domain]
---

```Delphi
fatWindows = 7
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Client: TvxHTTP;
  Domain: String;
  UserName: String;
  Password: String;
begin
  // Set the credentials before the first request.
  Client := Http;
  if Client = nil then Exit;
  Domain := 'example.invalid';
  UserName := 'Ready';
  Password := '';
  Client.AuthType := fatWindows;
  Client.Domain := Domain;
  Client.Username := UserName;
  Client.Password := Password;
end;
```

### Usage

`fatWindows` selects Windows SSPI/NTLM authentication, with the configured username, password and optional domain.

### Additional Technical Info

`fatWindows` is ordinal 7 of [`TvxAuthType`](../../Types/Enumerations/TvxAuthType.md). In HTTP it selects Indy's `TIdSSPINTLMAuthentication`, copies Username/Password and sets Domain on the SSPI/NTLM authentication object. In the mail provider table it selects `TIdSASLNTLM`.

Choose `fatWindows` when setting up Windows authentication. Use [`fatNTLM`](fatNTLM.md) when checking for the legacy value.

#### Operational boundaries and quirks

- “Windows” here describes an NTLM/SSPI authentication implementation, not automatic proof that the current service account will be used. The current HTTP callback still assigns the configured Username and Password and optionally Domain.
- Domain requirements depend on the server and account form. Test the exact `Domain`, `DOMAIN\user`/UPN convention and service identity in the deployment environment.
- NTLM is challenge/connection oriented; redirects, proxies, connection reuse and load balancers can affect negotiation. Constrain target hosts and redirects before enabling it.
- Configure TLS separately. Integrated authentication does not make the HTTP payload confidential.
- Proxy authentication supports only None, Basic and Windows in the current selection switch. Other auth enum values are not equivalent proxy choices.
- Do not expose credentials or diagnostic challenge material. Clear client authentication state when changing identity or trust boundary.

The constant only selects the handler; success/failure occurs during the protocol exchange.

**Related Code Library entries**

- [`TvxHTTP.Domain`](../../Classes/HTTP/TvxHTTP/Properties/Domain.md), [`Username`](../../Classes/HTTP/TvxHTTP/Properties/Username.md) and [`Password`](../../Classes/HTTP/TvxHTTP/Properties/Password.md).
- [`fatBasic`](fatBasic.md) and [`fatNone`](fatNone.md) - alternate proxy-supported selections.

**Further reading**

- [Microsoft NTLM overview](https://learn.microsoft.com/en-us/windows/win32/secauthn/microsoft-ntlm) - Windows authentication protocol context and security guidance.

### Additional AI Info

Choose `fatWindows` by the meaning of its [TvxAuthType](../../Types/Enumerations/TvxAuthType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.AuthType](../../Classes/HTTP/TvxHTTP/Properties/AuthType.md).

<small>Created 2026-07-15</small>
