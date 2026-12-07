---
title: fstTLS1_1
description: Preserves a legacy configuration value for TLS 1.1.
sidebar_position: 80
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, tls11, legacy, normalization, inconsistency]
---

```Delphi
fstTLS1_1 = 8
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Check which TLS setting is selected before a request.
  Value := Http.SSLClientType = fstTLS1_1;
end;
```

### Usage

Preserves a legacy configuration value for TLS 1.1. Transport and General Setup transfer convert it to `fstTLS11`. For new scripts choose a current TLS minimum appropriate for the endpoint. Directly indexing the protocol table with the old ordinal selects SSL 3.0.

### Additional Technical Info

`fstTLS1_1` is ordinal 8 in [`TvxSSLClientType`](../../Types/Enumerations/TvxSSLClientType.md). Its display label is **old**. See [SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) for local HTTP client settings and certificate checks.

### Additional AI Info

Choose `fstTLS1_1` by the meaning of its [TvxSSLClientType](../../Types/Enumerations/TvxSSLClientType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md).

<small>Created 2026-07-15</small>
