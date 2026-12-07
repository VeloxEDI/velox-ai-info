---
title: fstTLS13
description: Sets the minimum client version to TLS 1.3.
sidebar_position: 84
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls13, tls, http]
---

```Delphi
fstTLS13 = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstTLS13;
end;
```

### Usage

Sets the minimum client version to TLS 1.3. Use for a service that requires TLS 1.3. A peer that supports only TLS 1.2 cannot complete this handshake.

### Additional Technical Info

`fstTLS13` is ordinal 2 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **TLS v1.3**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**Further reading**

- [RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446).

### Additional AI Info

Choose `fstTLS13` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
