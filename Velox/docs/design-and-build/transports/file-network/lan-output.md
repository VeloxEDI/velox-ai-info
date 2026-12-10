---
title: "Configure LAN output"
description: "Configure outbound local or UNC folder delivery and verify naming, permissions, collision and receiver visibility."
sidebar_position: 70
classification: public
status: approved
owner: Cam Hart
keywords: [LAN output, UNC path, network share, file delivery]
---

Use LAN output to deliver a file to a local folder or network share. Enter the destination in **UNC Path**. The path can include `<DEFAULTDIR>` and runtime tags.

1. Enter an approved local/UNC destination accessible to the Velox service account; do not use a user-mapped drive.
2. Configure the Flow/File Connection so final names are unique and contract-compliant.
3. From the service account, write a test file to the destination. Test move or delete access if your configuration uses those operations.
4. Test same-name collision, share outage, slow copy, partial-file visibility and concurrent sends.
5. Confirm the Transport result and receiver processing separately.

If the receiver watches the target folder, agree on how it will tell a complete file from one still being copied. Check the destination before retrying.

## Technical reference

| Property | Effect |
| --- | --- |
| UNC Path | Destination folder on the service host or network share. Give the service account permission to create files there. |

See [common module properties](../../../administer-velox/modules-and-folders/common-module-properties.md) for the module name, folder, notes and **Active** setting. **Use max … simultaneous threads** limits how many files this Transport can send at the same time.
