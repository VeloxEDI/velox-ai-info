---
title: Put
description: Sends a synchronous PUT request with the complete nonempty pending body and captures the resulting response content and metadata.
sidebar_position: 13
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, put, request-body, idempotent]
---

```Delphi
procedure Put(const aURL: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Sends a synchronous PUT request with the complete nonempty pending body and captures the resulting response content and metadata.
  Http.ContentAsUTF8 := '{"status":"ready"}';
  Http.Header['Content-Type'] := 'application/json';
  Http.Header['If-Match'] := '"example-version"';
  Http.Put('https://api.example.invalid/resources/example-123');
  Value := Http.Response.ResponseCode;
end;
```

### Usage

Sends a synchronous PUT request with the complete nonempty pending body and captures the resulting response content and metadata.

### Additional Technical Info

`Put` selects the multipart form when one has been prepared. Otherwise it sends the complete nonempty raw [`Content`](../Properties/Content.md) stream. With neither prepared, it passes no body. [Multipart request example](../../TvxHTTP.md#send-multipart-form-data)

Velox does not define the representation, set `Content-Type`, add preconditions, validate the target or decide whether PUT creates/replaces a resource. The endpoint contract controls those meanings. Although PUT is idempotent by HTTP definition, concurrency and ambiguous failures still require care; use service-supported validators such as `If-Match` to avoid overwriting another change.

After a request attempt the raw body is cleared and the multipart builder retains its parts. An early authentication failure can return before either sending or finalising. A completed response body is captured and rewound.

Inspect the response for HTTP errors. Network, proxy, TLS and stream failures can raise. The local TLS callback stops a handshake when the library’s certificate preverification fails. [Client TLS settings](../Properties/SSLClientType.md)

Unlike [`Post`](Post.md), this wrapper calls Indy `DoRequest` directly and does not temporarily force HTTP/1.0; it uses the selected protocol version.

**Further reading**

- [RFC 9110 section 9.3.4: PUT](https://www.rfc-editor.org/rfc/rfc9110#section-9.3.4)
- [RFC 9110 section 9.2.2: Idempotent Methods](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2)
- [RFC 9110 section 13.1.1: If-Match](https://www.rfc-editor.org/rfc/rfc9110#section-13.1.1)
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525)

### Additional AI Info

For an outbound Put call, use the response on the same Http client before sending another request. Inspect the returned status before treating a parseable response body as a successful operation.

<small>Created 2026-07-15</small>
