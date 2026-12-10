---
title: "Troubleshoot Velox API requests"
description: "Diagnose route, authentication, status, timeout and proxy failures"
sidebar_position: 110
slug: /apis/api-troubleshooting
classification: public
status: review-required
owner: Cam Hart
keywords: [api, troubleshooting, http-status]
---

Find the failed request by its time, route, method and gateway correlation ID. Compare the HTTP response with the gateway log and the Flow log. Remove tokens and message contents before sharing evidence.

| Symptom | Checks | Safe action |
| --- | --- | --- |
| TLS connection fails or the API service will not start after a certificate change | Configured API hostname, certificate, matching private key, service-account access and expiry | Check the [API and web settings](../administer-velox/general-setup/api-and-web.md), restart after correction and verify trust from the client network path |
| 404/document missing | Published route, API/Flow active state, OpenAPI filename and deployed JSON | Correct and redeploy the coordinated route/document set; restart if routes load at startup |
| 401 or 403 | Gateway credential validity, expiry/scope and endpoint policy | Correct the managed credential or policy; do not bypass authentication |
| 405 | Client method, saved **REST Method**, gateway route and `Allow` header | Correct the mismatch. An authorised request rejected for its method stops before the Flow runs. |
| 500/503 | Flow/service availability, first causal execution-log error and dependency health | Disable traffic, correct the cause and test one request |
| Timeout | Gateway and Flow timeouts, long step and external-system state | Reconcile side effects before retry; do not assume cancellation |
| Empty/truncated body | Content type/length or chunked forwarding and request Definition | Test the approved gateway with representative body modes and sizes |
| Request reaches unexpected operation | Duplicate/path ordering, gateway route inventory and actual incoming method | Remove conflict, restart route-loading components and retest the exact method/path |
| Duplicate side effect after retry | Client/gateway retry policy, Flow idempotency and prior target state | Stop retries and reconcile the business key before controlled recovery |

## Velox-specific boundaries

- For a protected Flow, check authentication first. Once admitted, a request with a mismatched method returns 405. **ANY** accepts GET and POST.
- For gateway calls, verify the caller credential at the gateway and the gateway credential at the API service. After rotating service tokens, restart the matching API service.
- OpenAPI `X-ApiKey` and bearer declarations do not activate credential enforcement.
- An endpoint not found can return 500 in the core implementation; a disabled REST item returns 503. The gateway may intentionally normalise the public contract.
- Flow failures can return `application/problem+json` containing error descriptions/exception details and a log instance number. Apply the approved error-disclosure policy.
- After a timeout, find the Flow log and check whether the destination already accepted the request before retrying.

Send the same request through the public gateway again. Check the response, Flow log and receiving system. Give support the route, method, time, HTTP status and log numbers. Redact tokens and other credentials.

- [REST Flow configuration](../design-and-build/apis-and-openapi/rest-flows.md)
- [API deployment](../design-and-build/apis-and-openapi/api-deployment.md)
- [Execution Logs](execution-logs.md)
