---
title: Post
description: Sends a synchronous POST with the nonempty pending body, while the bundled Indy overload temporarily forces HTTP/1.0 for this request.
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, post, request-body, http-1-0, quirk]
---

```Delphi
procedure Post(const aURL: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Sends a synchronous POST with the nonempty pending body, while the bundled Velox overload temporarily forces HTTP/1.0 for this request.
  Http.ContentAsUTF8 := '{"event":"example"}';
  Http.Header['Content-Type'] := 'application/json';
  Http.Post('https://api.example.invalid/events');
  Value := Http.Response.ResponseCode;
end;
```

### Usage

Sends a synchronous POST with the nonempty pending body, while the bundled Velox overload temporarily forces HTTP/1.0 for this request.

### Additional Technical Info

`Post` sends the prepared multipart form if present, otherwise the nonempty raw [`Content`](../Properties/Content.md) stream. With neither prepared, the request has no body. See [Send multipart form data](../../TvxHTTP.md#send-multipart-form-data) for form lifetime and cleanup.

The bundled Indy implementation has a material protocol quirk: unless its unexposed `hoKeepOrigProtocol` option is set, the stream POST overload temporarily changes the client to HTTP/1.0, performs the request, then restores the prior [`ProtocolVersion`](../Properties/ProtocolVersion.md). `TvxHTTP` never enables that option. Therefore this method uses HTTP/1.0 even when the property reads `pv1_1`; other verb wrappers do not share this automatic downgrade.

Set the media type for a raw body. A multipart form supplies its own content type and boundary. The endpoint decides what POST does. After a timeout, check whether it accepted the operation before resubmitting.

Velox captures and rewinds the response body. The normal finaliser clears the raw body and leaves multipart parts available. An authentication failure before the send can return without a request or finalisation.

The call blocks and retains headers, cookies and authentication across requests. Keep communication logs free of credentials and sensitive bodies. Check the receiver before repeating a POST after an uncertain response.

**Further reading**

- [RFC 9110 section 9.3.3: POST](https://www.rfc-editor.org/rfc/rfc9110#section-9.3.3)
- [RFC 9112 section 2.3: HTTP Version](https://www.rfc-editor.org/rfc/rfc9112#section-2.3)
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525)

### Additional AI Info

For an outbound Post call, use the response on the same Http client before sending another request. Inspect the returned status before treating a parseable response body as a successful operation.

<small>Created 2026-07-15</small>
