---
title: fstTLS11
description: Sets a legacy minimum of TLS 1.1.
sidebar_position: 82
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls11, deprecated, legacy, security]
---

```Delphi
fstTLS11 = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstTLS11;
end;
```

### Usage

Sets a legacy minimum of TLS 1.1. Use a modern minimum for new connections. The runtime or peer can refuse obsolete versions.

### Additional Technical Info

`fstTLS11` is ordinal 4 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **TLS v1.1**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**Further reading**

- [RFC 8996: Deprecating TLS 1.0 and TLS 1.1](https://www.rfc-editor.org/rfc/rfc8996).

### Additional AI Info

Choose `fstTLS11` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
