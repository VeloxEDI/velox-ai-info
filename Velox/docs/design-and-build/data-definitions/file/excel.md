---
title: "Excel definitions"
description: "Configure workbook format detection, worksheets, ranges, templates and password handling for Velox Excel File Definitions."
sidebar_position: 60
classification: public
status: approved
owner: Cam Hart
keywords: [Excel, XLSX, XLS, workbook, output template, File Definition]
---

An Excel File Definition reads or writes workbook data through designed worksheets/ranges. Treat workbook layout as an interface contract: a renamed sheet, inserted heading or shifted range can change the data without changing the module name.

## Workbook settings

| Setting | Default | Effect |
| --- | --- | --- |
| **Auto-detect Excel format** | Selected | For output, Velox examines the template’s `.xls` or `.xlsx` extension when a template is supplied. With no template it reopens an existing workbook. For a brand-new file without a template, **Excel format** determines what is written. |
| **Excel format** | XLSX | Explicit workbook format when auto-detection is not used. The legacy Excel enum maps to the current Excel-file type during loading. |
| **Excel password** | Empty | Workbook password. Source review shows this value is persisted as a plain string rather than through the encrypted password pattern used by DB Connections. Do not use a sensitive reusable password; tightly restrict configuration/export access. |
| **Excel template** | Empty | Path to the workbook used as the basis for each new output. A specified template must exist and open under the runtime account. |
| **File encoding/BOM** | Inherited | Text-file settings exist on the shared class but do not replace workbook-format handling. Do not reason about XLSX as plain delimited text. |

:::warning Workbook passwords are not protected secret storage
The current Excel password property is saved without the shared Velox connection-password encryption wrapper. Avoid a sensitive password and control access to configuration databases, exports, backups and support bundles.
:::

## Design and test

1. Attach a test [File Connection](../../connections/file/index.md) and select a sanitised representative workbook.
2. Decide whether the contract fixes XLS/XLSX or permits auto-detection.
3. In **Design**, map each required worksheet/range and define stable fields and types.
4. Include examples of blank cells, dates/times, numbers stored as text, formulas, merged cells and repeated rows that the interface permits.
5. If writing from a template, test on every runtime host and retain the governed template alongside deployment configuration.
6. Open generated output in an independent reader and compare sheet names, ranges, values, formats and formulas required by the contract.

For a first export to `Example.xls` without a template, choose **XLS** explicitly. The `.xls` suffix alone does not switch the new workbook from the XLSX default. Test with the destination absent and again with an existing workbook if your Flow supports both.

Compare the underlying cell values as well as their display formatting, especially for dates and numbers. Use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing a shared worksheet, field or template.

## Additional AI Info

When diagnosing a workbook that the receiver cannot open, record whether the Flow created a new file, opened an existing file or started from a template. Capture the selected output format and inspect the actual workbook from that run. The extension alone is insufficient to identify the format.
