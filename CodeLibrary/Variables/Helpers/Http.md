---
title: "Http"
description: "Send an HTTP request and inspect the response."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - http
---

```Delphi
function Http: TvxHTTP;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Replace the example URL with the endpoint for this request.
  Http.Header['Accept'] := 'application/json';
  Http.Get('https://api.example.invalid/v1/status');

  if Http.Response.Success then
    Value := Http.Response.ContentAsUTF8
  else
    Value := Http.Response.ResponseCode;
end;
```

### Usage

Use `Http` when a script needs to read data from an HTTP endpoint. Set the request headers before the call. Check `Response.Success` before using the returned content.

### Additional Technical Info

The client keeps its request settings between calls. Set the headers and body that the next endpoint expects. Velox manages the client. See [TvxHTTP](../../Classes/HTTP/TvxHTTP.md) for the available methods and properties.

### Additional AI Info

For an outbound call, check the response status and read the required content before the next request on this helper. An error response may still contain a well-formed body.

<small>Created 2026-07-15</small>
