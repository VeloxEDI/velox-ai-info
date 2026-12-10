---
title: "Excel definitions"
description: "Configure workbook format detection, worksheets, ranges, templates and password handling for Velox Excel File Definitions."
sidebar_position: 60
classification: public
status: approved
owner: Cam Hart
keywords: [Excel, XLSX, XLS, workbook, output template, File Definition]
---

Use an Excel File Definition to read or write worksheet ranges. Check the sheet names, heading rows and ranges against a sample workbook. A moved column can change the values a Flow reads.

<span id="workbook-settings"></span>

## Technical reference

For **File Definition Name**, **File Connection**, **DB Connection**, **Folder** and **Notes**, see [shared File Definition settings](index.md#common-settings-and-actions).

| Setting | Default | Effect |
| --- | --- | --- |
| **Auto-detect Excel format** | Selected | For output, Velox examines the template’s `.xls` or `.xlsx` extension when a template is supplied. With no template it reopens an existing workbook. For a brand-new file without a template, **Excel format** determines what is written. |
| **Excel format** | XLSX | Explicit workbook format when auto-detection is not used. Clear **Auto-detect Excel format** to show the format selector. |
| **Excel password** | Empty | Workbook password. Velox stores this password in the configuration. Restrict access to the module and its exports. |
| **Output Template** | Empty | Path to the workbook used as the basis for each new output. A specified template must exist and open under the runtime account. |
| **Ignore truncated field warnings** | Cleared | Suppresses the warning when text exceeds the field size. Increase the defined size if you need the complete value. |
| **Ignore invalid numbers warnings** | Cleared | For number fields that Velox converts from text, a failed conversion gives zero and an information message instead of an error. Check how a zero amount will affect the result. |
| **Ignore invalid date/time format warnings** | Cleared | Suppresses the warning for a value that does not match the field’s date or time mask. Correct the mask if the sender uses a different format. |

:::warning Workbook passwords are not protected secret storage
A saved workbook password can be read from the configuration. Use a password specific to this workbook and restrict access to exports and backups.
:::

### Worksheet and row properties

| Property | Effect |
| --- | --- |
| Worksheet | Select the worksheet that contains the records. Check the name again if the supplier changes the workbook. |
| Cell Range | Enter a cell or range, such as `B2` or `B2:B8`, to place the dataview in the worksheet. |
| Cell Address | Associates a field with a cell in the layout. Use a sample row to check that the address selects the expected column. |
| End Value | Sets the marker used to find the end of the data. Leave it blank to use empty values. |
| End after X rows of | Stops reading this dataview after this many consecutive matching rows. A data row restarts the count. |
| Keep empty records in data view | Keeps intervening empty rows as records. The row that reaches the stop count ends the read. |
| Record Position | Sets the position of the dataview among the record layouts. |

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
