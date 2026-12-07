---
title: gtAuthCode
description: Selects Velox's direct authorization-endpoint request branch, which does not currently implement a complete OAuth authorization-code flow.
sidebar_position: 141
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, oauth, authorization-code, pkce, security]
---

```Delphi
gtAuthCode = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Client: TvxHTTP;
begin
  // Selects Velox's direct authorization-endpoint request branch, which does not currently implement a complete OAuth authorization-code flow.
  Client := Http;
  if Client = nil then Exit;
  Client.GrantType := gtAuthCode;
end;
```

### Usage

`gtAuthCode` selects Velox's direct authorisation-endpoint request branch, which does not currently implement a complete OAuth authorisation-code flow.

### Additional Technical Info

`gtAuthCode` is ordinal 1 of [`TvxGrantType`](../../Types/Enumerations/TvxGrantType.md). It selects `TvxOAuth2Authenticator.AuthorizeAuthCodeCredentials` after an expired/missing access token and the absence of a usable in-memory refresh token.

The selected routine requires both ClientId and ClientSecret, sends an HTTP GET to the configured authorization endpoint with `response_type`, `client_id`, `redirect_uri`, `scope` and `state`, and accepts only an HTTP 200 response.

The request parameters are currently added twice: ancestor property `AuthorizationRequestURI` first builds them into the client URL, then `AuthorizeAuthCodeCredentials` adds the same names as GET parameters on the request.

The class contains a separate public `AuthCodeToAccessToken` method, but it is not a Code Library surface and the current product has no production call to it.

#### Configuration and failure behavior

AuthURL, TokenURL and CallbackURL feed separate authenticator properties, but this selected branch uses the authorization endpoint only. A non-200 response raises its `error_description` when available, otherwise a generic OAuth exception. A 200 response without an access token does not itself raise here; the calling HTTP authentication path later treats a blank access token as an error.

Use this value only for an endpoint deliberately compatible with this non-standard direct-response behavior and only after a security review. For ordinary machine-to-machine access, use [`gtClientCredentials`](gtClientCredentials.md) when the provider supports it. A standards-compliant interactive authorization-code flow needs product implementation work and validation, including user-agent redirection, exact redirect handling, state/issuer checks and PKCE.

**Related Code Library entries**

- [`gtAuto`](gtAuto.md) - provider-table selection and unresolved fallback.
- [`gtClientCredentials`](gtClientCredentials.md) - non-interactive client grant branch.
- [`TvxHTTP.GrantType`](../../Classes/HTTP/TvxHTTP/Properties/GrantType.md) - HTTP configuration property.

**Further reading**

- [RFC 6749 authorization-code grant](https://www.rfc-editor.org/rfc/rfc6749#section-4.1).
- [RFC 9700 authorization-code and PKCE guidance](https://www.rfc-editor.org/rfc/rfc9700#section-2.1.1).

### Additional AI Info

Choose `gtAuthCode` by the meaning of its [TvxGrantType](../../Types/Enumerations/TvxGrantType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.GrantType](../../Classes/HTTP/TvxHTTP/Properties/GrantType.md).

<small>Created 2026-07-15</small>
