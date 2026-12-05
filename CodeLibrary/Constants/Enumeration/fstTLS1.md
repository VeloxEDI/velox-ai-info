---
title: fstTLS1
description: Sets a legacy minimum of TLS 1.0.
sidebar_position: 79
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls1, tls10, deprecated, security]
---

```Delphi
fstTLS1 = 5
```

### Example

```Delphi
function UsesDeprecatedTLS10(const Value: TvxSSLClientType): Boolean;
begin
  Result := Value = fstTLS1;
end;
```

### Usage

Sets a legacy minimum of TLS 1.0. Use a modern minimum for new connections. The runtime or peer can refuse obsolete versions.

### Additional Technical Info

`fstTLS1` is ordinal 5 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **TLS v1**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**External references**

- [RFC 8996: Deprecating TLS 1.0 and TLS 1.1](https://www.rfc-editor.org/rfc/rfc8996).

<small>Created 2026-07-15</small>
