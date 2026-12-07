---
title: fstAuto
description: Sets the minimum client version to TLS 1.2.
sidebar_position: 76
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls, ssl, auto, protocol, security]
---

```Delphi
fstAuto = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstAuto;
end;
```

### Usage

Sets the minimum client version to TLS 1.2. The peer and client can negotiate a later version. Check the negotiated version when diagnosing an interoperability issue.

### Additional Technical Info

`fstAuto` is ordinal 1 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **Auto**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**Further reading**

- [RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446) — TLS 1.3 negotiation.

### Additional AI Info

Choose `fstAuto` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
