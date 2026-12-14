---
title: "Operate Velox API Service"
description: "Start, stop, refresh and verify Velox API Service and its REST Flow endpoints."
sidebar_position: 30
classification: public
status: review-required
owner: Cam Hart
keywords: [Velox API Service, REST Flow, restart, listener]
---

Velox API Service receives requests for REST-enabled Flows on the port set in Velox Manager under **API Service**. Check the service’s connection and environment when a route is missing.

## Configuration contract

- The service command line selects a `Connections.json` key and unique name; the test flag selects test roles.
- **Bind IP** selects the local network interface. New installations use `127.0.0.1` for local access. Check both the address and the environment’s port when troubleshooting.
- With API SSL enabled, the service checks the hostname, certificate and key at startup. If startup fails after a certificate change, check those settings and the service account’s file access. See [API and web settings](../general-setup/api-and-web.md).
- You can enable or disable an individual REST Flow while the service is running. An ordinary configuration change can be acknowledged without reloading the endpoint.

:::caution Restart after endpoint changes
Restart Velox API Service as the safe verified refresh method after adding, removing or materially changing REST Flow endpoints.
:::

## Verify operation

1. Check the connection key, Test or Production and the listener port in the instance settings.
2. Confirm that the expected API service owns the port. Call a Test route through the gateway using the method in the published OpenAPI document.
3. Compare the HTTP response with the expected status and data. Open the matching Flow log and check any records or files the Flow created.

See [API troubleshooting](../../operate-and-troubleshoot/api-troubleshooting.md).
