---
title: "Report layout, output and delivery"
description: "Configure Report data/layout properties and Flow viewer, printer, file, email or REST output."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [Report layout, PDF, email, printer, Embed fonts]
---

Set the data source and layout on the Report. Set the format and destination on the Flow’s Report step. This lets you use one layout for more than one delivery method.

<span id="report-module-properties"></span>

## Technical reference

| Setting | New-Report default | Effect |
| --- | --- | --- |
| **Source type / Definition** | None | Data Definition linked into the ReportBuilder report/pipelines. |
| **If there is no data print as much as possible** | Selected | Allows a master record with an empty detail pipeline to render. An empty master view produces no report. |
| **Print individual report for each master record** | Cleared | Produces an individual report for each applicable master record. Verify file naming and recipient effects for multiple outputs. |
| **Use "warnings" for report errors rather than "errors"** | Cleared | Logs exceptions raised while rendering or delivering the Report as warnings. A run can then have a warning and still be missing its file, printout or email. Check the destination. |
| **Embed fonts in PDF output** | Cleared | Improves PDF portability but increases output size and depends on font embedding permissions/availability. |
| **Report Name** | New Report | Names the layout for selection on a Flow Report step. |
| **Folder / Notes** | Optional | Choose where the Report appears in Designer and record any instructions for its editor. |

### Properties in the layout designer

Select the report, a band or an object on the page to see its properties. To print one invoice with several lines, link the report to the invoice data, put line fields in the repeating detail area and preview an invoice with at least two lines.

| Select | Property | Effect on the result |
| --- | --- | --- |
| Report or data-aware object | DataPipeline | Selects the dataview that supplies records. Check this first if the preview is blank or shows the wrong records. |
| Data-aware text or image | DataField | Selects the field on that dataview. For example, set a line description to the description field on the lines view. |
| Label | Caption | Supplies fixed text, such as a column heading. Use a data-aware field when the text must change for each record. |
| Text field or Variable | DisplayFormat | Changes how a value appears, such as the number of decimal places on an amount. The source field keeps its value. |
| Text | Font / TextAlignment | Select the typeface and size and position the text within its box. Right alignment helps users compare amounts. |
| Text field | SuppressRepeatedValues | Prints the first value and suppresses consecutive repeats. Leave clear if every line must show the value. |
| Label or text field | AutoSize | Lets the object adjust to fit its text. Check neighbouring fields using the longest value you expect. |
| Object | Left / Top | Positions the object relative to its container. Moving a field within a detail band changes every detail row. |
| Object | Width / Height | Sets the space available for the object. A field that looks fine in Preview can still be too narrow for a longer value. |
| Object | Visible | Controls whether the object appears in the output. Use this when a layout includes optional content. |
| Image | Stretch / MaintainAspectRatio | Stretch fits the picture into the image area. Select MaintainAspectRatio to keep its proportions. |
| Band | PrintHeight | A static band keeps its height. A dynamic band can grow or shrink for content that stretches. |
| Report | PDFSettings → ScaleImages | Controls image scaling when creating a PDF. Set the image object’s **Stretch** and size to position it on the page. |

## Flow output properties

On the [Report step](../../flows/steps/report-step.md#technical-reference), choose **Screen**, **Printer**, **File** or **Email**. The default file format is PDF. Choose PDF, HTML, PNG, JPEG, BMP, XLSX, XLS or RTF to match how the receiver will use the output. For File, **File Name** sets the output path. For Email, **File Name** names the attachment. Send one Test email to check the subject, recipients and attachment names after Velox expands the tags.

Viewer output is interactive and unsuitable as an unattended service destination. Printer queues, output folders and fonts must be available to the runtime service account. Email requires the configured SMTP boundary and approved recipients. REST execution can stream Report output into the API response.

Select **Printer** on the Flow step to load the printer list. You can create a Report and generate PDF output on a host without a default printer.

## Use variables in Report code

ReportBuilder code in the main Report and child Reports can access Velox settings, globals, Flow locals and configured Variable Groups through `Settings`, `Globals`, `Locals` and `Variables`.

In the layout designer, open the **OnCalc** event for a report Variable. For a Variable named `Variable1`, the event can read the display value from a Variable Group.

```pascal
procedure Variable1OnCalc(var Value: Variant);
begin
  // Replace MyGroup and MyVariable with the codes from your Variable Group.
  // Omit the V_ prefix from the group code.
  Value := Variables['MyGroup']['MyVariable'].AsString;
end;
```

Preview the report and check the displayed value. If the expression reads a Flow local, also run the Report from the Flow that supplies the local.

## Layout verification

Test empty/one/many master/detail records, pagination, totals, long/non-ASCII content, Report code variable access, embedded fonts, every output type used, collision-safe filenames, multiple split outputs and the actual service account. Open generated files with an independent reader and verify recipient/printer delivery separately.
