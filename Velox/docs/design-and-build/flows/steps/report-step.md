---
title: "Configure a Report step"
description: "Configure source data, output destination, format, target details, attachments and email options for a Flow Report step."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Report step, PDF, printer, email, output file]
---

Choose the Report, its source data and where to send the result. A later failure in the Flow can leave a file, printed page or email that the Report already produced.

<span id="settings"></span>

## Technical reference

| Setting | Default | Effect |
| --- | --- | --- |
| **Report** | Empty reference | Report module to execute. |
| **Source Data** | None | Required Definition-backed source. |
| **Output Destination** | Screen | **Screen** opens a preview for the person running the Report. Choose **Printer**, **File** or **Email** for unattended delivery. |
| **Output type** | PDF | For File and Email, selects PDF, HTML, PNG, JPEG, BMP, XLSX, XLS or RTF. Choose the format the receiver can open. |
| **File Name** | Email destination | For Email, name the rendered attachment, for example `DailySummary.pdf`. Non-HTML email logs an error if this field is blank and still attempts to send. HTML goes in the message body and is also attached if you supply this name. |
| **Attachment** | Empty | Additional file paths for email. Separate multiple paths in this field with a vertical bar (`&#124;`). Velox expands tags before attaching. Check the received attachments because errors opening these additional files can pass without a log entry. |
| **Subject** | Empty | Sets the email subject after Flow tags expand. If blank, the subject starts with `(Velox) Report Attached From` followed by the sender name. |
| **BCC email** | Empty | Blind-copy recipients for email output. Other recipients do not see these addresses. |
| **Ignore empty source data and continue processing** | Cleared | With this option clear, an empty source cancels reporting. Select it to continue the Flow when the master dataview is empty. The step logs that it found no data and produces no report. The Report module controls what to print when a master record exists but its report data is empty. |
| **Printer Name** | Printer destination | Choose a printer available to the account running the Flow. Leave blank to use the current printer. |
| **File Name** | File destination | Enter the full output path and name. Velox creates missing folders and replaces a file at the same path. Use Flow tags to give each report a distinct name when needed. |
| **Email Address** | Email destination | Enter the To recipients. Flow tags can supply the address. |

## Test each destination separately

1. Select the [Report](../../transformations-output/reports/index.md) and compatible source.
2. Configure one controlled destination and keep the step out of automated execution.
3. Test empty/multiple records, pagination, long/non-ASCII data and output-name tags.
4. Open the file, check the printer queue or read the delivered email. Match it to the Flow log.
5. Repeat after changing output type, template, runtime identity or destination host.

For a REST invocation the step streams the selected format into the API response. This takes precedence over the configured destination. For scheduled or manual delivery, test the actual service identity, output path, printer or mailbox.

## Additional AI Info

For a missing attachment, identify the generated report filename and each extra attachment path separately. Check the received attachment list for the same run. An email with the generated PDF can still be missing an extra file that the runtime account could not read.
