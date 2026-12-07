---
title: "Configure a Report step"
description: "Configure source data, output destination, format, target details, attachments and email options for a Flow Report step."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [Report step, PDF, printer, email, output file]
---

A Report step opens its source Definition and renders a selected Report to a viewer, printer, file or email target. Report output is an external effect and is not undone by later database rollback.

## Settings

| Setting | Default | Effect |
| --- | --- | --- |
| **Report** | Empty reference | Report module to execute. |
| **Source Data** | None | Required Definition-backed source. |
| **Output destination** / `OutputDest` | Viewer | Viewer, printer, file or email. A service cannot use an interactive viewer as an unattended delivery design. |
| **Output type** / `OutputType` | PDF | Rendered content/output format. Confirm the exact options in the installed Designer and receiver contract. |
| **Output details** | Empty | For File, enter the complete output path including the filename. Velox creates missing folders and replaces an existing file at that path. For Printer, a blank value uses the current printer. For Email, enter the To recipients. These values can use Flow tags. |
| **File details** | Empty | For Email, name the rendered attachment, for example `DailySummary.pdf`. Non-HTML email logs an error if this field is blank and still attempts to send. HTML goes in the message body and is also attached if you supply this name. |
| **Attachment** | Empty | Additional file paths for email. Separate multiple paths in this field with a vertical bar (`&#124;`). Velox expands tags before attaching. Check the received attachments because errors opening these additional files can pass without a log entry. |
| **Miscellaneous** | Empty | Sets the email subject after Flow tags expand. If blank, the subject starts with `(Velox) Report Attached From` followed by the sender name. |
| **BCC email** | Empty | Blind-copy recipients for email output. Treat addresses as governed personal/business data. |

## Test each destination separately

1. Select the [Report](../../transformations-output/reports/index.md) and compatible source.
2. Configure one controlled destination and keep the step out of automated execution.
3. Test empty/multiple records, pagination, long/non-ASCII data and output-name tags.
4. Verify the physical file, printer job or received message plus its log—not only Flow status.
5. Repeat after changing output type, template, runtime identity or destination host.

For a REST invocation the step streams the selected format into the API response. This takes precedence over the configured destination. For scheduled or manual delivery, test the actual service identity, output path, printer or mailbox.

## Additional AI Info

For a missing attachment, identify the generated report filename and each extra attachment path separately. Check the received attachment list for the same run. An email with the generated PDF can still be missing an extra file that the runtime account could not read.
