---
title: "Response"
description: "Read or change the response for the current API call."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - response
---

```Delphi
function Response: TvxAPIResponse;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Return the response status if this event has an API response.
  Value := Null;
  if Response <> nil then
    Value := Response.StatusCode;
end;
```

### Usage

Read or change the response for the current API call. Use `Response` in an API action when you need to set the status or content returned to the caller. Check for `nil` before using it.

### Additional Technical Info

Velox manages this response. Use [Request](Request.md) to read the incoming request. See [TvxAPIResponse](../../Classes/HTTP/TvxAPIResponse.md) for the available methods and properties.

### Additional AI Info

For an inbound API Flow, set the response on the supplied Response object and inspect what the caller receives. For a call the script sends itself, inspect the response on its outbound Http client.

<small>Created 2026-07-15</small>
