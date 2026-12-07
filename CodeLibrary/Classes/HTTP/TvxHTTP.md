---
title: TvxHTTP
description: Provides Velox scripts with a reusable synchronous Indy HTTP client, pending request body, response facade and authentication configuration.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, http, client, request, response, authentication, tls]
---

```Delphi
TvxHTTP = class(TObject);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Use Velox scripts with a reusable synchronous Indy HTTP client, pending request body, response facade and authentication configuration.
  Http.Header['Accept'] := 'application/json';
  Http.Get('https://api.example.invalid/v1/status');

  if Http.Response.Success then
    Value := Http.Response.ContentAsUTF8
  else
    Value := Http.Response.ResponseCode;
end;
```

### Usage

Use `Http` to build a request and inspect its response in the same script. Use `ContentAsUTF8` for JSON text, a binary loader for a byte payload, or `Multipart` when the endpoint expects named form fields and files. Before reusing a client, choose the body and headers for the next request.

### Additional Technical Info

`TvxHTTP` is Velox's stateful outbound HTTP helper. It wraps one Indy client, a pending request-body memory stream, a response facade, a request-header list, a per-instance in-memory cookie manager, authentication/OAuth state and optional proxy/SSL/intercept objects.

Use the [`Http`](../../Variables/Helpers/Http.md) helper in ordinary scripts. It lazily returns the client owned by the current scripter, or a client injected by the host; never free that object. [`Create`](TvxHTTP/Methods/Create.md) instead returns a separate caller-owned instance that must be freed and requires a valid log object.

Find the ordinary verbs under **Methods** and response data under [`Response`](TvxHTTP/Properties/Response.md). Current scripts can also use the `Multipart` property and the `ClearOAuthToken` method. Check the Code Library packaged with the target installation when working across releases.

#### Send multipart form data

`Http.Multipart` is a client-owned form builder. `AddField(name, value)` adds a text part. `AddFile(fieldName, fileName, contentType)` adds a file part for a path readable by the executing account. The request uses the form’s generated boundary and content type while sending. A pending multipart form takes precedence over bytes already in `Http.Content` for POST, PUT, PATCH and `CustomRequest`.

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  // Read a JSON response only after a successful request.
  Http.Multipart.Clear;
  try
    Http.Multipart.AddField('reference', 'EXAMPLE-1001');
    Http.Post('https://api.example.invalid/submissions');
    if not Http.Response.Success then
    begin
      LogError('The example submission did not return a successful response.');
      Exit;
    end;
    Value := Http.Response.ResponseCode;
  finally
    Http.Multipart.Clear;
  end;
end;
```

The request finaliser clears the ordinary byte buffer and restores the previous content type. The form builder retains its parts until cleared or replaced by a raw-content setter or loader. A second request can therefore send the previous fields or files. Build each independent form from an empty builder.

#### Initial state

A newly constructed client has:

- HTTP/1.1 selected, redirects enabled and a 15-second connect timeout;
- Indy's default read timeout until changed;
- user agent `Mozilla/4.0 (compatible; Velox EDI)`;
- no authentication, `gtAuto` grant selection and automatic SSL type;
- a new empty header list, request stream and response stream; and
- header folding disabled.

Each instance receives a newly created cookie manager. Cookies can persist between calls on that same client, but the current cache factory does not copy them into a shared/persistent store.

#### Request lifecycle

Verb methods execute synchronously in the calling script thread. The shared terminal:

1. resolves explicit or operating-system proxy settings;
2. creates raw-wire intercept and SSL objects when locally managed;
3. clears the prior **response body**;
4. configures SSL and authentication;
5. applies stored headers;
6. calls Indy with the selected method and URL;
7. rewinds a captured response body to position zero; then
8. clears the raw body, restores the prior content type after multipart use, disconnects and flushes intercepted traffic. The multipart form remains available until cleared.

HTTP statuses such as 4xx and 5xx normally do not raise: Velox enables Indy's no-protocol-error-exception and error-content options so scripts can inspect [`Response`](TvxHTTP/Properties/Response.md). DNS, socket, TLS, proxy, stream and other operational failures can still raise after normal finalisation.

There are two state exceptions to understand. Authentication can fail and return before the request `try/finally`, leaving pending body/connection/intercept state intact. Also, only response content is explicitly cleared before a call; if a failure occurs before Indy receives a new response, status and header getters can still reflect older Indy metadata. Treat response metadata as current only after a completed request.

#### Security and operational boundaries

The local HTTP client uses TaurusTLS. Its verification callback continues only when the library’s preverification succeeds and logs the depth and error on failure. The negotiated protocol and the effective trust and host-name checks depend on the deployed connection. [TLS client settings](TvxHTTP/Properties/SSLClientType.md)

The class accepts caller-supplied URLs and can reach resources available to the Velox process, so configuration/script authority is also outbound-network authority. Apply an allowlist where URLs can be influenced by external data; do not permit loopback, link-local, metadata-service or internal-management targets unintentionally.

When HTTP communication logging is enabled, the intercept buffers and stores decoded raw request/response traffic with the URL. Headers, tokens, credentials, query values and bodies can enter logs. This also duplicates whole messages in memory and attempts text decoding even for binary traffic.

Use one client per concurrent script. Headers, cookies, authentication settings, response metadata and multipart parts can persist between sequential calls.

**Further reading**

- [RFC 9110 section 9: Methods](https://www.rfc-editor.org/rfc/rfc9110#section-9)
- [RFC 9110 section 15: Status Codes](https://www.rfc-editor.org/rfc/rfc9110#section-15)
- [RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525)

### Additional AI Info

For an outbound call, configure the Http client before sending and read the response for that call before issuing another request. To find where a script receives or passes a `TvxHTTP` value, check the declarations for [Http](../../Variables/Helpers/Http.md).

<small>Created 2026-07-15</small>
