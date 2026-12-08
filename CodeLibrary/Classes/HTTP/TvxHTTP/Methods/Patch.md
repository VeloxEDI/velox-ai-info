---
title: Patch
description: Sends a synchronous PATCH request with the complete nonempty pending body and captures the response through the shared HTTP pipeline.
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, patch, request-body, concurrency]
---

```Delphi
procedure Patch(const aURL: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Sends a synchronous PATCH request with the complete nonempty pending body and captures the response through the shared HTTP pipeline.
  Http.ContentAsUTF8 := '{"status":"ready"}';
  Http.Header['Content-Type'] := 'application/merge-patch+json';
  Http.Header['If-Match'] := '"example-version"';
  Http.Patch('https://api.example.invalid/resources/example-123');
  Value := Http.Response.ResponseCode;
end;
```

### Usage

Sends a synchronous PATCH request with the complete nonempty pending body and captures the response through the shared HTTP pipeline.

### Additional Technical Info

`Patch` sends a prepared multipart form in preference to the raw [`Content`](../Properties/Content.md) buffer. Without a form, it sends the full nonempty buffer or passes no body when empty. [Multipart request example](../../TvxHTTP.md#send-multipart-form-data)

Velox does not select a patch document format, set `Content-Type`, add `If-Match`, determine whether the server supports PATCH or verify that the modification was applied. Those are endpoint-contract responsibilities. Use the exact media type and precondition expected by the service; PATCH is not inherently idempotent.

The request normally clears raw content and retains the multipart form. Clear and rebuild the form for an independent operation. An authentication preflight failure can return before sending. Velox captures and rewinds a completed response.

HTTP 4xx/5xx statuses normally remain inspectable through [`Response`](../Properties/Response.md). Network/TLS/proxy/stream errors can raise. Retrying after an ambiguous failure can apply the patch twice; require an idempotency/precondition design before doing so.

The call blocks and reuses headers, cookies and authentication. The local TLS callback stops a handshake when the library’s certificate preverification fails. [Client TLS settings](../Properties/SSLClientType.md)

**Further reading**

- [RFC 5789: PATCH Method for HTTP](https://www.rfc-editor.org/rfc/rfc5789)
- [RFC 9110 section 13.1.1: If-Match](https://www.rfc-editor.org/rfc/rfc9110#section-13.1.1)
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525)

### Additional AI Info

For an outbound Patch call, use the response on the same Http client before sending another request. Inspect the returned status before treating a parseable response body as a successful operation.

<small>Created 2026-07-15</small>
