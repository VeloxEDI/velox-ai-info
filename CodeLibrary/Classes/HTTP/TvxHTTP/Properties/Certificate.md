---
title: Certificate
description: Select the private-key file for a NetSuite or Microsoft OAuth client assertion.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, oauth, netsuite, private-key, certificate]
---

```Delphi
property Certificate: string read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Select the private-key file for a NetSuite or Microsoft OAuth client assertion.
  Http.AuthType := fatNetsuiteOAuth;
  Http.GrantType := gtClientCredentials;
  Http.Certificate := 'C:\ProgramData\Velox\Secrets\netsuite-private-key.pem';
  Value := Http.Certificate;
end;
```

### Usage

Set `Certificate` to the protected EC private-key file registered for the application’s client assertion. NetSuite uses this path for client credentials. Microsoft uses it when a certificate path is supplied. The process running the script needs read access.

### Additional Technical Info

The default is empty. On first use, `CreateJWTToken` reads the PEM as ASCII and caches it. The key must contain a supported EC private key.

For both supported assertion paths the client builds these JWT values.

- `iss` and `sub` are the configured [client ID](ClientId.md).
- `scope` set to [`Scope`](Scope.md);
- `aud` is the effective [token endpoint](TokenURL.md), including an explicitly configured override.
- issue time `Now` and expiry 59 minutes later;
- `kid` set from [`Secret`](Secret.md); and
- The EC curve selects the signature algorithm. P-256 selects ES256, P-384 selects ES384, P-521 selects ES512 and secp256k1 selects ES256K. Confirm provider acceptance for the registered key.

The cache is not keyed by filename. Changing `Certificate` after the first assertion does not clear the cached key, and [`ClearAuthentication`](../Methods/ClearAuthentication.md) does not clear it either. Use a new `TvxHTTP` object after rotating or changing the key file.

The file is opened using the Velox process account and can therefore expose any readable file if the path is untrusted. Keep it outside script/source repositories, restrict its ACL to the service identity and administrators, and obtain the path from approved protected configuration. The key is retained as a managed string and is not explicitly zeroed. Missing, unreadable or malformed key material raises during authentication before the resource request.

This key signs OAuth assertions. Configure HTTPS trust separately for the token endpoint and the protected resource.

**Further reading**

- [RFC 7523 section 2.2: JWTs for OAuth client authentication](https://www.rfc-editor.org/rfc/rfc7523#section-2.2)
- [Oracle NetSuite OAuth 2.0 client-credentials flow](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_162730264820.html)
- [Oracle NetSuite example for creating and exchanging the signed JWT](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0907012935.html)

### Additional AI Info

Use `Http.Certificate` with the `TvxHTTP` receiver illustrated here. The example accesses it through [Http](../../../../Variables/Helpers/Http.md).

<small>Created 2026-07-15</small>
