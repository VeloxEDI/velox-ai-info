---
title: "Use the Velox API front end"
description: "Publish REST routes through the gateway and check that its OpenAPI document matches the running service."
sidebar_position: 40
slug: /apis/api-front-end
classification: public
status: approved
owner: Cam Hart
keywords: [api-proxy, scalar, swagger]
---

Use the gateway to publish routes and interactive API documentation. At startup it reads the environment’s active APIs and REST Flows. It forwards requests to Velox API Service over HTTPS.

## What the front end provides

| Capability | Source of configuration | Operator responsibility |
| --- | --- | --- |
| Proxy routes | Active API and REST Flow rows | Validate uniqueness, paths, methods and upstream target before accepting traffic. |
| OpenAPI/interactive reference | Exported OpenAPI JSON | Deploy the matching approved file and prevent unintended test/internal server details from being published. |
| Gateway boundary | Deployment configuration and middleware | Configure real TLS, authentication, authorisation, request limits, rate limits, header policy and logging. These are not supplied by an API module. |

## Publish an approved build

1. Configure protected VxConfig/VxData connections and the upstream Velox API Service address through the deployment's secret/configuration mechanism.
2. Deploy the validated OpenAPI JSON using the filename configured by the API module.
3. Validate every database-derived route for non-empty, unique, permitted paths and methods before startup.
4. Configure approved authentication, authorisation, TLS and header allowlists. Ensure the upstream rejects spoofed identity headers from all other sources.
5. Apply body-size, request-time, connection and rate limits appropriate to downstream capacity. Decide how retries and idempotency are handled before enabling mutating POST routes.
6. Start the front end and confirm its route/document inventory.
7. Test the gateway contract end to end, including authentication/authorisation failures, body forwarding, query encoding, content types, status mapping, correlation and restart-required configuration changes.

With **ANY**, the gateway publishes a GET route. The underlying API service accepts GET and POST for this setting. Choose an explicit method when publishing an operation, and test it at the gateway URL used by clients. Check the deployed OpenAPI file separately if the route works but the interactive documentation is missing.

If the test fails, close the public route and restore the previous gateway configuration and API document. Keep the request time and the matching gateway and Velox log numbers. Remove credentials from any logs you share.

- [Generate OpenAPI](openapi.md)
- [Troubleshoot API requests](../../operate-and-troubleshoot/api-troubleshooting.md)
