---
title: fatNetsuiteOAuth
description: Uses an account-specific token endpoint and a signed OAuth client assertion for NetSuite.
sidebar_position: 49
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, authentication, oauth, netsuite, jwt, certificate]
---

```Delphi
fatNetsuiteOAuth = 5
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Client: TvxHTTP;
  Account: String;
  CertificateFile: String;
begin
  // Uses an account-specific token endpoint and a signed OAuth client assertion for NetSuite.
  Client := Http;
  if Client = nil then Exit;
  Account := 'Ready';
  CertificateFile := 'C:\Example\Work\sample.txt';
  Client.AuthType := fatNetsuiteOAuth;
  Client.Tenant := Account;
  Client.Certificate := CertificateFile;
  Client.GrantType := gtClientCredentials;
end;
```

### Usage

Use `fatNetsuiteOAuth` with the registered account, application and signing key to obtain a NetSuite bearer token.

### Additional Technical Info

`fatNetsuiteOAuth` is ordinal 5 of [`TvxAuthType`](../../Types/Enumerations/TvxAuthType.md). It selects the product's NetSuite-specific client-credentials implementation.

| Setting | Current source-defined default |
|---|---|
| Authorization endpoint | `https://%s.app.netsuite.com/app/login/oauth2/authorize.nl.` |
| Token endpoint | `https://%s.suitetalk.api.netsuite.com/services/rest/auth/oauth2/v1/token` |
| HTTP scope | `restlets,rest_webservices,suite_analytics` |
| SMTP/IMAP scope | blank |
| `gtAuto` provider grant | `gtClientCredentials` |

`Tenant` supplies the account value for the default endpoint. The client sends a signed assertion using the [configured private key](../../Classes/HTTP/TvxHTTP/Properties/Certificate.md). The key curve determines the signature algorithm. The effective token endpoint supplies the audience.

#### Quirks and prerequisites

- In this path, `ClientSecret` is also used as the NetSuite certificate key ID. If Secret is blank, the generic configuration code falls back to Password, so document which property carries the key ID in the deployed configuration.
- Certificate is a file path loaded when the assertion is first needed. File existence, format, key algorithm and access rights are not validated when the constant is assigned.
- System clock accuracy matters because JWT issue/expiry claims are time based.
- The default scope is comma-separated source text. Confirm it matches the account's integration record and the exact NetSuite service being called.
- Tokens, certificate private material, key IDs and account identifiers must be protected. Do not embed a production path/secret in reusable script examples.
- Check any TokenURL or Scope override against the provider registration. A TokenURL override changes both where Velox sends the request and the assertion audience.

**Further reading**

- [RFC 7523: JWT profiles for OAuth 2.0 client authentication](https://www.rfc-editor.org/rfc/rfc7523) - client-assertion model.
- [RFC 7518: JSON Web Algorithms](https://www.rfc-editor.org/rfc/rfc7518) - ES512 identifier and signing requirements.

### Additional AI Info

Choose `fatNetsuiteOAuth` by the meaning of its [TvxAuthType](../../Types/Enumerations/TvxAuthType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.AuthType](../../Classes/HTTP/TvxHTTP/Properties/AuthType.md).

<small>Created 2026-07-15</small>
