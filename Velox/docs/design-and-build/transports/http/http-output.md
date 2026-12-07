---
title: "Configure HTTP output"
description: "Configure HTTP upload method, headers, redirects, body/form encoding, multipart field name, TLS and retry."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [HTTP output, POST, multipart, ContentFieldName, headers]
---

Use HTTP output to send a request to a partner endpoint. Confirm the method, destination and response the partner uses to acknowledge receipt.

| Setting | Default | Effect/quirk |
| --- | --- | --- |
| Host/URL | Empty | Tag-processed destination. Prevent untrusted data from choosing the host. |
| Send method | POST | HTTP method used to upload/send. |
| Form encoding | None | Body/form encoding mode. Match content type and receiver contract. |
| Content field name | `file` | Multipart file field; runtime falls back to `file` if blank. |
| Headers | Empty | Tag-processed custom headers. Avoid secrets in traces and ordinary configuration where dedicated auth exists. |
| Protocol version | HTTP/1.1 | HTTP/1.0 or HTTP/1.1. |
| Handle redirects / Follow location | Selected / selected | Use **Handle redirects** to control whether Velox follows an HTTP redirect. Check the final host and response when testing. |
| Connect / read timeout | `15` / `0` | Network waits; a timeout does not prove the server rejected the request. |

For the configured Transport, test the selected method and form encoding against the receiver using a synthetic file. Check the field name, content type, HTTP status and receiver response. A timeout can occur after acceptance. Reconcile the receiver’s record before retrying. See [Transport operations](../operate-transports.md).

If a script constructs the request itself, use the scripting client’s [multipart form example](https://docs.veloxedi.com/code-library/Classes/HTTP/TvxHTTP#send-multipart-form-data). Its prepared form stays on the client between calls.
