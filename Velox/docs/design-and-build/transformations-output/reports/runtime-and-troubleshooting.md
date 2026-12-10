---
title: "Report runtime and troubleshooting"
description: "Diagnose Report data linking, rendering, service-account output, warnings and irreversible delivery effects."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [Report runtime, rendering error, email output, print output]
---

If a Report step fails, check its source data, layout and output destination. Before retrying, look for any file, print job or email it already produced.

| Symptom | Investigation |
| --- | --- |
| Fields/layout missing | Open the Report after saving the Definition. Check that its main dataview is selected and that each layout field still exists on that view. |
| No report for an empty dataset | Check the master view first. With zero master records, no report is rendered. **Ignore empty source data** can make that outcome informational. With a master record and zero detail records, check **Print with no data**. |
| One output per record is wrong | Split setting, selected master view, output-name uniqueness and record count. |
| File path fails | Evaluated path/name and service-account create/write rights. |
| Printer differs from Designer | Printer installation/defaults/access on the service host/account. |
| The email arrived without the expected file | Check **File details** for the rendered attachment name, and verify each extra path under the runtime account. The additional-attachment loop can stop quietly on an inaccessible file while the send still proceeds. |
| Error appears as warning | **Ignore report errors** can downgrade applicable failures; clear it when output integrity must stop the Flow. |
| PDF appearance differs | Font availability/embedding, viewer and page/layout settings. |
| An image changes on PDF export | Compare Preview with a newly exported PDF. Check **PDFSettings → ScaleImages** for export and the image’s **Stretch** and **MaintainAspectRatio** settings for its size and shape on the page. |
| Non-printer output opens a printer connection | Confirm the current Velox executable and Report configuration. Current Report creation and non-printer export defer physical-printer setup; only printer output should require the selected printer. |

Test mode is not a delivery sandbox for Reports. Use sanitised data and controlled recipients, printer and folders. If a retry can reproduce output, use a correlation-safe filename/message policy and reconcile the first attempt before replay. See [layout/output](layout-output-and-delivery.md), [status/logging](../../flows/runtime/status-and-logging.md) and [Execution Logs](../../../operate-and-troubleshoot/execution-logs.md).
