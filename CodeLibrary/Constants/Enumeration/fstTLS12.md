---
title: fstTLS12
description: Sets the minimum client version to TLS 1.2.
sidebar_position: 83
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls12, protocol, security, current]
---

```Delphi
fstTLS12 = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstTLS12;
end;
```

### Usage

Sets the minimum client version to TLS 1.2. A successful connection can negotiate TLS 1.2 or a later version supported by both peers.

### Additional Technical Info

`fstTLS12` is ordinal 3 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **TLS v1.2**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**Further reading**

- [RFC 5246: TLS 1.2](https://www.rfc-editor.org/rfc/rfc5246).

### Additional AI Info

Choose `fstTLS12` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
