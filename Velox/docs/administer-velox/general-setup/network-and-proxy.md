---
title: "Network and proxy settings"
description: "Configure the shared proxy values used by Velox HTTP and related network consumers."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [proxy, network, Windows authentication, General Setup]
---

Enter the proxy address and credentials if a supported Transport must use a proxy. Test it from the service host with the service account.

## Technical reference

| Property | Type/default | Effect and conditions |
| --- | --- | --- |
| **Automatically detect proxy server** | Selected by default | Clear this to show the manual proxy fields. Enter the host and port if the connection must use a specific proxy. |
| **Host** | string / empty | Names the computer that acts as the proxy. |
| **Port** | integer / `0` | Sets the port used to connect to the proxy. |
| **Authorization Type** | None by default | For an authenticated proxy use Basic or Windows, as required by the proxy. |
| **Username** | string / empty | Identifies the account Velox uses to sign in to the proxy. |
| **Password** | encrypted persisted string / empty | Supplies the password for that proxy account. |
| **Domain** | string / empty | Identifies the Windows domain for Windows authentication. |

## Validation

1. Check the proxy options for the Transport you are configuring.
2. Test DNS, TCP and proxy authentication under the runtime service identity.
3. Use a controlled endpoint and inspect the HTTP/Transport log without enabling sensitive body/header logging unnecessarily.
4. If an endpoint needs a direct connection, verify its route with the network administrator and test that endpoint.

Use the proxy account assigned to the service. Check that it can reach the same endpoint after you save the settings.
