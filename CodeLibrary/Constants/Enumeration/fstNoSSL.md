---
title: fstNoSSL
description: Detaches the local HTTP TLS handler.
sidebar_position: 77
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls, ssl, plaintext, security, no-ssl]
---

```Delphi
fstNoSSL = 0
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstNoSSL;
end;
```

### Usage

Detaches the local HTTP TLS handler. Use only for an endpoint deliberately configured for plain HTTP.

### Additional Technical Info

`fstNoSSL` is ordinal 0 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **None**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

### Additional AI Info

Choose `fstNoSSL` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
