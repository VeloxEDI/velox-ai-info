---
title: TvxSSLClientType
description: Selects the TLS minimum version for Velox clients and identifies legacy saved values.
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, enumeration, tls, ssl, http, security, indy]
---

```Delphi
TvxSSLClientType = (fstNoSSL, fstAuto, fstTLS13, fstTLS12, fstTLS11, fstTLS1, fstSSL3, fstTLS1_2, fstTLS1_1)
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Client: TvxHTTP;
begin
  // Selects the TLS minimum version for Velox clients and identifies legacy saved values.
  Client := Http;
  if Client = nil then Exit;
  // Require TLS 1.2 or later.
  Client.SSLClientType := fstTLS12;
end;
```

### Usage

Choose the earliest TLS version the remote service and your deployment allow. With **Auto**, a TLS-enabled client accepts TLS 1.2 or later. Check the negotiated connection when you need the actual version.

| Value | Ordinal | Display label | Effect |
| --- | --- | --- | --- |
| `fstNoSSL` | 0 | None | Detaches the local HTTP TLS handler. |
| `fstAuto` | 1 | Auto | Sets the minimum client version to TLS 1.2. |
| `fstTLS13` | 2 | TLS v1.3 | Sets the minimum client version to TLS 1.3. |
| `fstTLS12` | 3 | TLS v1.2 | Sets the minimum client version to TLS 1.2. |
| `fstTLS11` | 4 | TLS v1.1 | Sets a legacy minimum of TLS 1.1. |
| `fstTLS1` | 5 | TLS v1 | Sets a legacy minimum of TLS 1.0. |
| `fstSSL3` | 6 | SSL v3 | Sets the obsolete SSL 3.0 minimum. |
| `fstTLS1_2` | 7 | old | Preserves a legacy configuration value for TLS 1.2. |
| `fstTLS1_1` | 8 | old | Preserves a legacy configuration value for TLS 1.1. |

### Additional Technical Info

`TaurusSSLTypeArray` supplies `SSLOptions.MinTLSVersion` for the local HTTP client, scripting email and base Transport. The raw table entries for `fstTLS1_2` and `fstTLS1_1` are SSL 3.0. The Transport and General Setup transfer paths convert those historical values to the current ordinals. Use the named current constants when setting the script property directly.

**Related Code Library entries**

- [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md) - direct client property and handler effect.
- [TvxHTTP.Certificate](../../Classes/HTTP/TvxHTTP/Properties/Certificate.md) - separate certificate configuration input.
- [TvxHTTP.AuthType](../../Classes/HTTP/TvxHTTP/Properties/AuthType.md) - credentials that require protected transport.

**Further reading**

- [RFC 8446 TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446) - TLS 1.3 protocol specification.
- [RFC 8996 TLS deprecation](https://www.rfc-editor.org/rfc/rfc8996) - deprecates TLS 1.0 and TLS 1.1.

### Additional AI Info

For a real script declaration that uses `TvxSSLClientType`, start with [TvxHTTP.SSLClientType](../../Classes/HTTP/TvxHTTP/Properties/SSLClientType.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
