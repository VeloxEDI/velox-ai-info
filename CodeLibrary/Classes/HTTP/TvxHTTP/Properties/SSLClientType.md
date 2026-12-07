---
title: SSLClientType
description: Set the minimum TLS version for requests using the local HTTP client.
sidebar_position: 24
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, tls, ssl, certificate-validation]
---

```Delphi
property SSLClientType: TvxSSLClientType read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Set the minimum TLS version for requests using the local HTTP client.
  Http.SSLClientType := fstTLS12;
  Http.Get('https://api.example.invalid/v1/status');
  Value := Http.Response.ResponseCode;
end;
```

### Usage

Set this property before the request. The default `fstAuto` permits TLS 1.2 or later. Use `fstTLS13` when the endpoint requires TLS 1.3. With `fstNoSSL`, the local HTTP client detaches its TLS handler. See the [complete list of values](../../../../Types/Enumerations/TvxSSLClientType.md).

### Additional Technical Info

`TvxHTTP.ConfigureSSL` assigns `SSLOptions.MinTLSVersion` on the local TaurusTLS handler before issuing the request. When a Transport supplies its own handler, that Transport configures TLS. The local verification callback continues only on a successful library preverification result and logs the error and depth on failure. The protocol property alone cannot tell the caller which trust store, verification mode or host name checks were active on a deployed connection.

The local proxy selection also considers the SSL client type. Changing the property applies to subsequent requests and preserves existing authentication state.

**Further reading**

- [RFC 9325: Recommendations for Secure Use of TLS and DTLS](https://www.rfc-editor.org/rfc/rfc9325)
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525)

### Additional AI Info

Use `Http.SSLClientType` with the `TvxHTTP` receiver illustrated here. The example accesses it through [Http](../../../../Variables/Helpers/Http.md).

<small>Created 2026-07-15</small>
