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
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstSSL3;
end;
```

### Usage

Sets the obsolete SSL 3.0 minimum. Use a modern TLS minimum for new connections.

### Additional Technical Info

`fstSSL3` is ordinal 6 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **SSL v3**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

**Further reading**

- [RFC 7568: Deprecating SSLv3](https://www.rfc-editor.org/rfc/rfc7568) - prohibition and migration context.

### Additional AI Info

Choose `fstSSL3` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
