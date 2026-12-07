---
title: Password
description: Stores the credential whose meaning changes between HTTP password, bearer token, OAuth fallback secret and resource-owner password modes.
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, password, bearer-token, oauth, secret]
---

```Delphi
property Password: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Stores the credential whose meaning changes between HTTP password, bearer token, OAuth fallback secret and resource-owner password modes.
  Http.ClearAuthentication;
  Http.AuthType := fatBearer;
  Http.Password := '<bearer-token-from-approved-secret-store>';
  Http.Get('https://api.example.invalid/v1/status');
  Value := Http.Response.ResponseCode;
end;
```

### Usage

Stores the credential whose meaning changes between HTTP password, bearer token, OAuth fallback secret and resource-owner password modes.

### Additional Technical Info

`Password` defaults to an empty string and is retained in memory as an ordinary string. Its meaning depends on [`AuthType`](AuthType.md) and [`GrantType`](GrantType.md):

| Mode | Meaning and use |
|---|---|
| `fatBasic` | Password used by HTTP Basic authentication. |
| `fatBearer` | Complete bearer access token; Velox emits `Authorization: Bearer ` followed by this value. |
| `fatWindows` | Password supplied to Indy's SSPI/NTLM object alongside username and domain. |
| OAuth with blank [`Secret`](Secret.md) | Fallback OAuth `ClientSecret`. This fallback applies even when the same value also has another role. |
| OAuth `gtPassword` | Resource-owner password sent to the token endpoint, as well as the fallback client secret when `Secret` is blank. |

The OAuth password-grant body is built by direct concatenation. This value is not percent-encoded, and the parameter is emitted as capitalised `Password` rather than RFC 6749's lowercase `password`. Characters such as `&`, `=`, `+` and `%` can change parsing. The grant also places client and resource-owner credentials in the request body and should be treated as legacy compatibility, not a preferred design.

Writing a new value does not update a compatible authentication object that already exists. Call [`ClearAuthentication`](../Methods/ClearAuthentication.md) before applying a changed Basic, bearer or Windows credential. For OAuth, that method does not invalidate an unexpired cached token; use a fresh `TvxHTTP` object when rotating identity or secret material.

Treat the password as a secret held in memory. Use the deployment’s credential source, send it only over an authenticated channel to the intended provider, and keep it out of script text, returned values and logs.

**Further reading**

- [RFC 7617: The Basic HTTP Authentication Scheme](https://www.rfc-editor.org/rfc/rfc7617)
- [RFC 6750 section 2.1: Authorization request header](https://www.rfc-editor.org/rfc/rfc6750#section-2.1)
- [RFC 6749 section 4.3: Resource-owner password credentials](https://www.rfc-editor.org/rfc/rfc6749#section-4.3)
- [RFC 9700 section 2.4: Resource-owner password credentials grant](https://www.rfc-editor.org/rfc/rfc9700#section-2.4)

### Additional AI Info

Use `Http.Password` with the `TvxHTTP` receiver illustrated here. The example accesses it through [Http](../../../../Variables/Helpers/Http.md).

<small>Created 2026-07-15</small>
