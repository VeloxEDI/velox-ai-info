---
title: "Work with VxData transactions"
description: "Search, review and update supported business transactions"
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [transaction, shipment, event, issue]
---

Open a shipment or consignment to inspect its lines, events, tracking and status. If a transaction is missing, check whether your account has access to the relevant billing, consignor or consignee party.

## Review a transaction

1. Open the relevant Transaction page and apply the narrowest available identifiers, dates, party or status filters.
2. Open the intended record and confirm its manifest/header/consignment identity, party, current status, revision and related lines/events before editing.
3. Understand displayed defaults. New shipments can inherit application/party defaults for billing, consignor/consignee, service/type, dates and temperature; confirm them for the real transaction.
4. Change only fields your business process owns and enter required reason/evidence where the deployment provides it.
5. Save once, follow the applicable booking or pricing action, then reopen the record and confirm the stored result. The current portal shipment-pricing action requires the `GetShipmentPrice` procedure supplied in SQL Server VxData 1.20. Check compatibility with your administrator before relying on it after a [VxData 1.21 upgrade](../install-and-upgrade/install/configure-databases.md).
6. If a configured print/book/Flow action is required, run it separately and verify its result.

If you can open a transaction but cannot edit it, check which party owns the transaction and which parties your account can edit. Ask the administrator to correct the assignment if it is wrong.

Do not use repeated Save, refresh or action clicks to resolve a slow response; they can create duplicate work. If data is missing or wrong, preserve the transaction identifier and timestamp, avoid changing unrelated fields, and escalate through the configured support process.

The portal does not by itself establish whether a downstream partner received a message. Correlate with Velox Flow/Transport evidence where applicable.

- [Run portal Flow actions](flow-actions.md)
- [Access and navigation](access-and-navigation.md)
- [Troubleshoot the portal](troubleshooting.md)
