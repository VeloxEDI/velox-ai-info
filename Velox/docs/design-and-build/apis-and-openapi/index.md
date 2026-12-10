---
title: "Build APIs with Velox"
description: "Set up a REST Flow, describe it in OpenAPI and make it available through the gateway."
sidebar_position: 10
slug: /apis/
classification: public
status: approved
owner: Cam Hart
keywords: [api, openapi, rest]
---

Configure a REST Flow to handle the request, add it to an API module to describe it, then publish it through your gateway. Check access control and HTTPS before making the endpoint available to clients.

The API capability has three distinct layers:

| Layer | Responsibility | Important boundary |
| --- | --- | --- |
| REST-enabled Flow | Endpoint, accepted method, anonymous access, request/response Definitions and result codes | Velox API Service checks access and method before starting the Flow. Flow logic validates business data and performs the work. |
| API module | Groups REST Flows and creates the OpenAPI document | Document generation does not deploy routes or enforce security. |
| Gateway/front end | Public route, TLS, authentication, authorisation, limits and documentation UI | This must be designed and operated as the untrusted-network security boundary. |

<span id="implementation-path"></span>

## Configure and publish an API

1. Define the document identity and server metadata in [API module properties](api-module-properties.md).
2. [Configure a REST-enabled Flow](rest-flows.md) and test it locally with fictional data.
3. [Generate and export OpenAPI](openapi.md), then validate the document against actual behaviour.
4. [Deploy the API safely](api-deployment.md) behind an approved boundary.
5. Where approved, [publish through the Velox API front end](api-front-end.md).
6. Use [API troubleshooting](../../operate-and-troubleshoot/api-troubleshooting.md) without exposing credentials or payloads.

Do not expose Velox API Service directly to an untrusted network. OpenAPI security declarations describe a contract; they do not create runtime enforcement by themselves.

## Technical reference

[API properties, server URLs and OpenAPI fields](api-module-properties.md#technical-reference).
