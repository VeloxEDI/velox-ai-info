---
title: "Invoke a Flow through REST"
description: "Configure a Flow REST endpoint, request/response Definitions, OpenAPI metadata, status codes and deployment security boundaries."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [REST Flow, endpoint, request Definition, response Definition, OpenAPI]
---

Select **REST** when an HTTP request should start the Flow. Configure the method, endpoint and response, then test a request through the same gateway that clients will use.

<span id="endpoint-settings"></span>

## Technical reference

| Setting | Default | Effect and constraint |
| --- | --- | --- |
| **REST method** | GET | The service admits the selected method. **ANY** admits GET and POST. Check which methods the gateway publishes for this path. |
| **REST endpoint** | New setup can propose `/api/{Flow FID}` | Sets the path clients call. Velox adds a leading slash if needed. Choose a path clients can keep using, such as `/api/orders`. |
| **Groups** | Empty | OpenAPI grouping/tags. |
| **Summary** | Empty | Concise operation summary. |
| **Description** | Empty list | Detailed OpenAPI/client description. |
| **Documentation** | Empty | Additional documentation text/reference. |
| **Parameters** | Empty list | Supplies the names and types of query parameters in OpenAPI. See [REST query parameters](../../apis-and-openapi/rest-flows.md#query-parameters). |
| **Allow anonymous requests (do not authenticate)** | Cleared | Allows a request without a bearer credential to start this Flow. Leave it clear if callers must authenticate. |
| **Default Success Result / Default Client Error Result / Default Server Error Result** | `200` / `400` / `500` | HTTP status codes returned for the applicable outcomes. Preserve standard semantics unless the API contract explicitly differs. |
| **Request Definition** | None | Structured request data item/Definition. |
| **Response Definition** | None | Structured response data item/Definition. |

## Configure and deploy

1. Design and test request/response Definitions, including empty, invalid, repeated and maximum-size inputs.
2. Select REST execution, method, endpoint and status results; write accurate OpenAPI metadata.
3. Keep anonymous access disabled and configure the approved gateway/authentication policy independently.
4. Restart/resynchronise the API runtime after route changes because endpoint managers load configuration into runtime state.
5. Test GET/POST/method rejection, authentication, content type, validation, timeouts, concurrency and error responses through the real gateway.

A failed Flow can return `application/problem+json` with log details. Match the response to its execution log. If the destination limits simultaneous requests, enforce that limit at the gateway and test the route under load.

For credential setup, route checks and a test through the deployed gateway, see [API deployment](../../apis-and-openapi/api-deployment.md). For capacity planning, see [runtime performance](../runtime/performance-considerations.md).
