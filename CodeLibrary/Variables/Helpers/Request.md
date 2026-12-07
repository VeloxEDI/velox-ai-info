---
title: "Request"
description: "Read the path and other details of the current API request."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variables
  - helpers
  - request
---

```Delphi
function Request: TvxAPIRequest;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Return the request path without its query string.
  Value := '';
  if Request <> nil then
    Value := Request.PathInfo;
end;
```

### Usage

Read the path and other details of the current API request. Use `Request` in a script that handles an incoming API call. Check for `nil` before reading request properties.

### Additional Technical Info

Velox manages the request for the API call. To set the status or content sent back to the caller, use [Response](Response.md). See [TvxAPIRequest](../../Classes/HTTP/TvxAPIRequest.md) for the available methods and properties.

### Additional AI Info

For an inbound API event, get the method, path and required input from the request supplied to that event. Use the Http client for a separate outbound call.

<small>Created 2026-07-15</small>
