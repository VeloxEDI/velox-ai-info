---
title: "Configure a REST-enabled Flow"
description: "Define a REST endpoint, request data and response behaviour"
sidebar_position: 30
slug: /apis/rest-flows
classification: public
status: approved
owner: Cam Hart
keywords: [rest, flow, endpoint]
---

In Test, select **REST** as the Flow trigger. Choose the HTTP method and endpoint, then select the Definitions for the request and response. Send a sample request and check the response body and status code.

<span id="rest-properties"></span>

## Technical reference

| Setting | Default or format | Runtime effect and guidance |
| --- | --- | --- |
| **REST Endpoint** | Empty; when created, `/api/<Flow FID>` may be assigned | Sets the path clients call. Choose a unique path such as `/api/orders`. Velox adds a leading slash when needed. |
| **REST Method** | GET | The service checks the configured method before starting the Flow. **ANY** accepts GET and POST. The gateway must also publish the intended method. |
| **Groups** | Empty, semicolon-separated | OpenAPI tag/group metadata. Use group names declared on the API module. |
| **Summary** | Empty | Short OpenAPI operation summary. |
| **Description** | Empty | Detailed operation behaviour, validation and side-effect description. |
| **Documentation URL** | Empty | External operation documentation reference. Use only a stable, approved URL. |
| **Parameters** | None | Enter the name and type of each query parameter that clients can pass in the URL. Velox includes each row as a query parameter in OpenAPI. Validate the value in the Flow before using it. |
| **Default Success Result** | `200` | Status returned when execution completes without an error Flow-log state. |
| **Default Client Error Result** | `400` | A Flow ending in Error uses this result. An Issue uses the success result on GET and the client-error result on the non-GET path. Check the execution log alongside the HTTP response. |
| **Default Server Error Result** | `500` | Status used for fatal execution exceptions. |
| **Allow anonymous requests (do not authenticate)** | Off | Leave cleared for a protected Flow. Configure bearer access in [General Setup](../../administer-velox/general-setup/api-and-web.md). Selecting it permits anonymous requests at the service. The gateway can require its own authentication. |
| **Request Definition** | None | Optional structured request body Definition used by runtime binding and OpenAPI schema generation. |
| **Response Definition** | None | Optional structured response Definition used by runtime binding and OpenAPI schema generation. |

### Query parameters

For example, add `orderNumber` as **String** if the caller will send `GET /api/orders?orderNumber=00127`. A string preserves the leading zeroes in the published contract. A GET Flow can read the supplied query field from its locals.

| Choose this type | When to use it |
| --- | --- |
| String | Text or an identifier whose spelling matters, such as an order number. |
| Integer (Int32) / Integer (Int64) | A whole number. Select the size your callers need. |
| Float / Double | A number that can have a fractional part. |
| Boolean | A true or false value. |
| Date / Datetime | A calendar date or a date and time. |
| Guid / Email / URI / Hostname / IPv4 / IPv6 | Text with a specified format. Select the format the client should supply. |

## Request and response processing

- GET query fields are copied into Flow locals. Request headers, including any deployment-specific identity header, are also available to the runtime.
- Admitted methods other than GET use the request and response objects. Confirm that the gateway forwards the body for the method and content framing your client uses.
- The response Definition supplies the structured response where configured. The selected Definition's MIME type is used in the generated OpenAPI document.
- A failed Flow can return `application/problem+json`; verify its real payload and status through the deployed gateway.
- A direct request for an unknown endpoint returns HTTP 500. A disabled REST manager returns HTTP 503. Check the route, environment and service state.
- A recognised caller using the wrong method receives HTTP 405. Check the `Allow` response header against the client method and the gateway route.

## Configure the Flow

1. Build and manually test the Flow's data and steps in the test context.
2. Select REST execution and enter a unique, stable **REST Endpoint**.
3. Select GET for query-driven retrieval or POST when the Flow consumes a request body. Confirm the deployed gateway maps the same method.
4. Add a clear summary, description and parameter metadata.
5. Select request and response Definitions where structured bodies are required.
6. Configure success, client-error and server-error status values according to the reviewed API contract.
7. Check the client and gateway timeouts. The service waits five minutes for execution before requesting termination and waiting for the worker to finish. After a timeout, check the Flow log and external result before resending.
8. Save and resynchronise or restart the API runtime as required, then test through the approved boundary.

## Verify

Test valid, missing, malformed, oversized, duplicate and boundary input. Confirm response body, content type, status, execution log, idempotency behaviour and external state. Repeat tests for the actual incoming method because configured method metadata is not sufficient. Endpoint metadata, anonymous flags and OpenAPI security entries do not replace gateway authentication or Flow-level authorisation.

Concurrent REST requests can reach the same Flow. Set a gateway limit if the destination requires serial processing, then test two requests with distinct business keys in Test.

If a test fails, disable the route at the gateway or Flow, retain the request correlation and log evidence, restore the previous configuration and verify before reopening traffic.

- [Generate OpenAPI](openapi.md)
- [Deploy safely](api-deployment.md)
- [Troubleshoot requests](../../operate-and-troubleshoot/api-troubleshooting.md)
