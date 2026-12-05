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
procedure ConfigureCurrentDefault(Client: TvxHTTP);
begin
  Client.SSLClientType := fstAuto;
end;
```

### Usage

Sets the minimum client version to TLS 1.2. The peer and client can negotiate a later version. Check the negotiated version when diagnosing an interoperability issue.

### Additional Technical Info

`fstAuto` is ordinal 1 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **Auto**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**External references**

- [RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446) — TLS 1.3 negotiation.

<small>Created 2026-07-15</small>
