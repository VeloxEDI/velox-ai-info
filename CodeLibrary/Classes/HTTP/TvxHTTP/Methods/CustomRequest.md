---
title: CustomRequest
description: Sends a synchronous HTTP request with a caller-supplied method token, optional pending body and captured response through Indy's generic request terminal.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, custom-method, request, body]
---

```Delphi
procedure CustomRequest(const aCustomMethod: string; const aURL: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Sends a synchronous HTTP request with a caller-supplied method token, optional pending body and captured response through Indy's generic request terminal.
  Http.Header['Accept'] := 'application/json';
  Http.CustomRequest('PROPFIND', 'https://api.example.invalid/resources');
  Value := Http.Response.ResponseCode;
end;
```

### Usage

`CustomRequest` sends a synchronous HTTP request with a caller-supplied method token, optional pending body and captured response through Velox's generic request Velox.

### Additional Technical Info

`CustomRequest` stores `aCustomMethod` and `aURL`, selects the custom-method branch, and synchronously invokes Indy's generic `DoRequest`. It returns no value; inspect [`Response`](../Properties/Response.md) after completion.

The method token is passed through without trimming, uppercasing or validation. Supply a valid protocol token such as a registered extension method. Never concatenate untrusted text into the method because whitespace/control characters can corrupt the request line.

A prepared multipart form takes priority and supplies the content type and boundary. Otherwise the method sends the complete nonempty [`Content`](../Properties/Content.md) buffer. Specify the endpoint’s media type for raw content. [Multipart request example](../../TvxHTTP.md#send-multipart-form-data)

The request applies proxy, TLS, authentication and stored headers, then captures the response body. Normal finalisation clears raw content, retains multipart parts and disconnects. Authentication preflight can exit earlier.

HTTP error statuses normally remain available rather than raising. Operational failures still raise, and stale prior status/header metadata can remain if no new response was received.

Choose an approved HTTPS destination. For certificate or protocol errors, check the service host’s trust configuration and the [TLS client settings](../Properties/SSLClientType.md).

**Further reading**

- [RFC 9110 section 9: Methods](https://www.rfc-editor.org/rfc/rfc9110#section-9)
- [IANA HTTP Method Registry](https://www.iana.org/assignments/http-methods/http-methods.xhtml)
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525)

### Additional AI Info

For an outbound CustomRequest call, use the response on the same Http client before sending another request. Inspect the returned status before treating a parseable response body as a successful operation.

<small>Created 2026-07-15</small>
