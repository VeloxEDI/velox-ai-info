---
title: "Run Velox actions from the VxData portal"
description: "Use configured portal actions that invoke Velox Flows"
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [portal, flow, action]
---

The portal can list non-system Flow mappings and invoke the configured Velox Flow through Velox API Service. Transaction, party and product pages can also expose configured print/action codes. A mapping uses a portal **Code** and Velox **Action FID**; the portal looks up the current Velox configuration to obtain name, description and last-run evidence.

| Mapping field | Purpose |
| --- | --- |
| **Code** | Unique portal action key used by buttons/calls. |
| **Name / Description** | Portal-facing guidance; the linked Velox Flow name/description may be displayed when found. |
| **Action FID** | GUID identity of the Velox Flow in the connected configuration database. |
| **Show** | For supported print actions, selects in-browser display versus file download behaviour. |
| **System Setting** | Separates system/internal mappings from the user Flow list. |

## Run an action

1. Confirm the portal context, selected records and intended action.
2. Check that the action name and description match the business outcome. If the portal reports a missing assignment/Flow, ask an administrator to correct **Administration > Config > Flows** and verify the FID in the connected Velox configuration.
3. Select **Execute** once. The button appears when the portal finds the mapped Flow in the connected configuration.
4. Wait for the success message or record the error. The Flow list refreshes after a successful request. For a print action, check the displayed or downloaded file.
5. Verify the affected transaction and, where applicable, Velox execution and Transport outcome.

For a print action, the portal sends the selected record IDs using GET. For an action on the Flow list it uses POST. Both request `Flow/<Action FID>` from the configured service. The current API service matches the configured REST endpoint path, so finding the Flow in the list proves only that the mapping exists. If **Execute** fails, have an administrator compare the requested path, method and access requirements with the deployed endpoint. See [portal troubleshooting](troubleshooting.md).

Administrators must map only approved active Flows, restrict portal access to intended users, protect the portal-to-Velox network boundary and retest mappings after configuration promotion or service restart. A Flow list entry is not a complete per-action authorisation system.

- [Flow concepts](../design-and-build/flows/flow-concepts.md)
- [Transaction workflows](transaction-workflows.md)
- [Access and navigation](access-and-navigation.md)
- [Troubleshoot the portal](troubleshooting.md)
