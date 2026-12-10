---
title: "API module properties"
description: "Configure API document identity, server URLs, groups, contact/licence metadata, linked REST Flows and generated OpenAPI schema."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [API module, OpenAPI metadata, server URL, groups, linked REST Flow]
---

Create an API module to group related REST Flows and publish their OpenAPI description. Set access rules and TLS on the services that receive requests.

<span id="properties"></span>

## Technical reference

| Setting | New-API default | Effect/validation |
| --- | --- | --- |
| **API name** | New API | Module identity and base of the generated safe schema filename. |
| **Version** | `v1.0` | Required for schema generation and included in document/file identity. Enter the version that clients need to identify this API. |
| **API description** | Empty | Describes the purpose of the API in the generated document. |
| **Production URL / Production Description** | Empty / Production URL | Production `servers` entry. At least production or test URL is required to create a schema. |
| **Test URL / Test Description** | Empty / Development URL | Non-production `servers` entry. Do not publish an internal address unintentionally. |
| **Group Name** | Empty | Semicolon-separated OpenAPI tags. |
| **Group Description** | Empty | Enter the descriptions in the same order as the group names. |
| **Terms URL** | Empty | Link clients can open to read the API terms of service. |
| **Contact Name / Contact URL / Contact Email** | Empty | Tells clients who supports the API, which website to visit and where to send questions. |
| **License Name / License URL** | Empty | Names the licence and links clients to its terms. |
| **Documentation URL** | Empty | External documentation reference. |
| **API actions** | None | Lists the linked REST Flows and their status. Select the Flows whose operations this API should describe. |
| **OpenAPI schema** | Empty | Generated JSON stored on the module; regenerate after API/Flow metadata changes. |
| **Active** | Selected or cleared | Include this API in the active catalogue when the gateway loads its routes. |
| **Folder / Notes** | Optional | Choose where the API appears in Designer and record instructions for editors. |

The schema filename is derived from a safe module name plus version and exported beneath the configured web install path's `wwwroot/openapi` folder or a user-selected JSON file. Runtime service endpoints are loaded separately; exporting JSON does not deploy/restart them.

## Linked API actions

Each API action links a Flow to this API. Check its name and active state in the action list. If you change the Flow endpoint, method, data Definitions or status codes, generate the schema again so callers see the new contract.

Group names are split on semicolons and group descriptions on `~`. Because those lists are positional, review the generated tags after adding, removing or reordering a group. An empty or misaligned description does not provide useful client guidance.

## Safe change procedure

1. Configure accurate metadata and approved server URLs.
2. Add only active, reviewed REST Flows and verify unique endpoints/method metadata.
3. Generate the document and resolve validation errors.
4. Review the JSON for unintended routes, internal addresses, data schemas and misleading security declarations.
5. Deploy the schema to the API front end. Send one authorised request and check its response.

After a route change, reload the routes on the gateway and API service. Call the new path and inspect the published schema to check both changes.

See [REST Flows](rest-flows.md), [OpenAPI generation](openapi.md) and [API deployment](api-deployment.md).
