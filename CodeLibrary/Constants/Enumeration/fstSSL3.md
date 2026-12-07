---
title: fstSSL3
description: Sets the obsolete SSL 3.0 minimum.
sidebar_position: 78
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, ssl3, obsolete, insecure, protocol]
---

```Delphi
fstSSL3 = 6
```

### Example

```Delphi
function IsObsoleteSSL(const Value: TvxSSLClientType): Boolean;
begin
  Result := Value = fstSSL3;
end;
```

### Usage

Sets the obsolete SSL 3.0 minimum. Use a modern TLS minimum for new connections.

### Additional Technical Info

`fstSSL3` is ordinal 6 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **SSL v3**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**External references**

- [RFC 7568: Deprecating SSLv3](https://www.rfc-editor.org/rfc/rfc7568) - prohibition and migration context.

<small>Created 2026-07-15</small>
