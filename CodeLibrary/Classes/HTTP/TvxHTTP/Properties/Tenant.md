---
title: Tenant
description: Supplies the Microsoft tenant or NetSuite account used in default OAuth endpoints.
sidebar_position: 28
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, oauth, tenant, microsoft, netsuite]
---

```Delphi
property Tenant: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Set the Microsoft tenant or NetSuite account identifier used by the provider’s endpoint templates.
  Http.AuthType := fatMicrosoftOAuth;
  Http.Tenant := '00000000-0000-0000-0000-000000000000';
  Http.ClientId := 'velox-integration-client';
  Http.Secret := '<secret-from-approved-configuration>';
  Value := Http.Tenant;
end;
```

### Usage

Set the Microsoft tenant or NetSuite account identifier used by the provider’s endpoint templates.

### Additional Technical Info

`Tenant` defaults to an empty string and affects built-in OAuth provider templates:

- Microsoft inserts it as the path segment in both `login.microsoftonline.com/<Tenant>/oauth2/v2.0/authorize` and `/token`.
- NetSuite substitutes the account identifier into its default authorisation and token host names.
- Google and custom provider defaults do not contain a tenant placeholder, so the property has no direct effect unless other configuration uses it.

Velox interpolates the value with string formatting. It does not trim, percent-encode or validate it as a Microsoft tenant identifier, NetSuite account ID, DNS label or safe URI component. Treat it as administrator-controlled configuration, not input from a message, API caller or partner file.

For NetSuite, check that the selected account and effective token endpoint match the application’s registration.

Explicit [AuthURL](AuthURL.md) and [TokenURL](TokenURL.md) override the corresponding templates. The signed assertion takes its audience from the effective token endpoint.

Writing a new tenant does not invalidate an unexpired OAuth access token or cached NetSuite private key. Create a new `TvxHTTP` object when moving between tenants and never reuse an authenticated client across security domains.

**Further reading**

- [Microsoft identity platform OAuth 2.0 client-credentials flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow)
- [Oracle NetSuite OAuth 2.0 client-credentials flow](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_162730264820.html)

### Additional AI Info

Use `Http.Tenant` with the `TvxHTTP` receiver illustrated here. The example accesses it through [Http](../../../../Variables/Helpers/Http.md).

<small>Created 2026-07-15</small>
