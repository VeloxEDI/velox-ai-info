---
title: "Deploy a Velox API safely"
description: "Configure the gateway and API service, then test an authorised request and a rejected request."
sidebar_position: 60
slug: /apis/api-deployment
classification: public
status: approved
owner: Cam Hart
keywords: [api-deployment, tls, authentication]
---

For a gateway deployment, configure the user’s access in VxData and the gateway token in the intended environment. The gateway sends the resolved user number to Velox API Service over HTTPS. Restart that API service after changing its credentials.

## Required boundary

```text
Client -> TLS gateway/front end -> restricted upstream -> Velox API Service -> Flow -> data/external systems
```

The gateway authenticates the caller, authorises the exact operation, validates method/path/body limits, applies rate/concurrency controls and strips untrusted identity headers. The Flow still validates business data and authorisation context before causing side effects.

## Deployment gate

1. Approve the network diagram, trust boundaries, DNS, certificates and allowed callers.
2. Configure TLS termination and TLS-protected upstream traffic where required; do not silently downgrade HTTPS.
3. Configure the gateway's upstream token and the matching **Gateway token** in Velox Manager under **API Service → Connection** for the selected environment. Keep gateway and direct API tokens distinct. Apply the deployment’s operation-level authorisation and traffic limits.
4. Restrict direct network access to Velox API Service.
5. Set gateway limits for payload size, timeout and concurrent requests based on the capacity of the Flow and its destination.
6. Deploy matching configuration, REST Flows and validated OpenAPI JSON.
7. Restart or refresh components whose routes are loaded at startup.
8. Test authentication failure, authorisation, GET/POST and rejected methods, fixed/chunked bodies, size/time limits, headers, redirects, status mapping and log sanitisation.
9. Test retry/idempotency and partial-side-effect recovery for every mutating operation.
10. Monitor one controlled request before opening wider traffic.

Before opening the route to clients, test a request with an expired credential and a request for the wrong path. Confirm that the gateway checks the upstream certificate and replaces caller-supplied identity headers.

Rollback by closing the gateway route, stopping new requests, preserving logs, restoring the coordinated configuration/document/build and reconciling any completed Flow side effects. A timeout or failed HTTP response does not prove that downstream work was not committed.

- [Use the API front end](api-front-end.md)
- [Control Velox services](../../administer-velox/service-control/index.md)
