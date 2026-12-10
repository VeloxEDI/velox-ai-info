---
title: "Run Velox actions from the VxData portal"
description: "Use configured portal actions that invoke Velox Flows"
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [portal, flow, action]
---

Use a portal action to run the Velox Flow configured for that action code. Check the selected transaction and party before you start. The mapping links the portal **Code** to a Velox **Action FID**.

| Mapping field | Purpose |
| --- | --- |
| **Code** | Unique portal action key used by buttons/calls. |
| **Name / Description** | Portal-facing guidance; the linked Velox Flow name/description may be displayed when found. |
| **Action FID** | GUID identity of the Velox Flow in the connected configuration database. |
| **Show** | For shipment, party and product print actions, selected or unset opens the PDF in the browser. Clearing it requests a download. |
| **System Setting** | Separates system/internal mappings from the user Flow list. |

## Run an action

1. Confirm the portal context, selected records and intended action.
2. Check that the action name and description match the business outcome. If the portal reports a missing assignment/Flow, ask an administrator to correct **Administration > Config > Flows** and verify the FID in the connected Velox configuration.
3. Select **Execute** once. The button appears when the portal finds the mapped Flow in the connected configuration.
4. Wait for the message and record any error. After a print action, open the PDF and check the records inside it. For a multi-record download, the portal uses the first selected ID in the filename.
5. Verify the affected transaction and, where applicable, Velox execution and Transport outcome.

For a print action, the portal sends the selected record IDs using GET. For an action on the Flow list it uses POST. Both request `Flow/<Action FID>` from the configured service. The current API service matches the configured REST endpoint path, so finding the Flow in the list proves only that the mapping exists. If **Execute** fails, have an administrator compare the requested path, method and access requirements with the deployed endpoint. See [portal troubleshooting](troubleshooting.md).

Map the active Flows users are meant to run. Restrict access to the portal and its connection to Velox. After promoting a Flow or restarting the service, sign in with a Test user and check which actions that user can start.

- [Flow concepts](../design-and-build/flows/flow-concepts.md)
- [Transaction workflows](transaction-workflows.md)
- [Access and navigation](access-and-navigation.md)
- [Troubleshoot the portal](troubleshooting.md)

## Additional AI Info

To trace a portal request, record the selected record IDs, whether the user chose a print or a Flow list action, and the resulting request method and endpoint. Match those details to the deployed REST Flow and its execution log. For a multi-record print, inspect the document contents because the filename uses only the first selected ID.
