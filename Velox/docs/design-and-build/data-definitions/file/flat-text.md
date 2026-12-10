---
title: "Flat text, CSV and fixed-width definitions"
description: "Configure delimiters, fixed-width fields, quoting, encoding, exclusions and invalid-data policy for flat File Definitions."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [flat file, CSV, fixed-width, delimiter, encoding, File Definition]
---

For CSV or other delimited text, select **Delimited Fields?**. For fixed-width records, clear it and set each field’s position and width.

<span id="parsing-and-writing-settings"></span>

## Technical reference

For **File Definition Name**, **File Connection**, **DB Connection**, **Folder** and **Notes**, see [shared File Definition settings](index.md#common-settings-and-actions).

| Setting | Default | Runtime effect |
| --- | --- | --- |
| **Delimited Fields?** | Cleared | When selected, fields are separated by `Delimiter`; otherwise designed positions and lengths define fixed-width fields. |
| **Field Delimiter** | `44` (comma) | Integer character code used between delimited fields. Common values include `9` for tab, `44` for comma and `124` for pipe. |
| **Record Delimiter** | CRLF | Record boundary mode. Choose the contract's line break; select custom only when a literal custom boundary is required. |
| **Custom Record Delimiter** | Empty | Used only when record delimiter is custom. Test whether the value represents the exact characters required by the engine. |
| **Quote strings** | Cleared | Quotes string fields on output. |
| **Quote character** | `34` (double quote) | Integer character code used for quoting. |
| **Quote any data type** | Cleared | Extends output quoting beyond strings. Use only when the receiving contract requires it. |
| **Top Lines Excluded / Bottom Lines Excluded** | `0` / `0` | Skips the configured number of leading or trailing lines during input. Use these counts for heading or trailer lines outside the record layout. |
| **Text encoding** | ANSI | Initial encoding. Input auto-detection is enabled by default and may select a different encoding. |
| **Write BOM** | Cleared | Adds a byte-order mark to UTF-8 output. For UTF-16 output, selecting this option also writes an extra zero byte after the mark. Leave it clear if the receiver accepts UTF-16 without a mark. If the receiver requires a standard UTF-16 mark, check the output before delivery. |
| **Print header row** | Cleared | Writes field headings for formats/designs that support a header. |
| **Trim strings** | Cleared | Trims strings in file processing. This is distinct from the inherited **Disable string trim** setting. Test their combined effect. |
| **Extended characters allowed** | Cleared | Allows extended characters in the file engine. Encoding still has to represent them correctly. |
| **Auto-detect record delimiter** | Cleared | Attempts to infer record boundaries. Prefer an explicit contract for production. |
| **Auto-detect encoding** | Selected | Recognises UTF-8, UTF-16 little-endian and UTF-16 big-endian byte-order marks (BOMs). Without a recognised BOM, Velox uses the Definition’s file encoding. For a sender using UTF-8 without a BOM, select UTF-8 in the Definition. |
| **Attempt other encoding** | Selected | Tries an alternate decoder if conversion raises an error. If the selected decoder accepts the bytes but produces the wrong text, the fallback does not run. Check a known non-ASCII field in the result. |
| **Enable null in data** | Cleared | Permits null bytes/data that would otherwise stop normal loading. Enable only for a documented source contract. |

## Invalid-data policy

Leave these options clear while you test a new Definition. If the Flow must accept an exception, check the affected row and field in the output.

### Handling input that differs from the Definition

| Property | Effect |
| --- | --- |
| **Ignore truncated field warnings** | Suppresses the warning when text exceeds the field size. Increase the defined size if you need the complete value. |
| **Ignore invalid numbers warnings** | For number fields that Velox converts from text, a failed conversion gives zero and an information message instead of an error. Check how a zero amount will affect the result. |
| **Ignore invalid date/time format warnings** | Suppresses the warning for a value that does not match the field’s date or time mask. Correct the mask if the sender uses a different format. |
| **Ignore extra fields** | Skips fields beyond the defined layout. This setting also suppresses the field-count error on short rows. Compare the resulting columns before enabling it. |
| **Ignore undefined records** | Skips input records whose record identifier has no matching design. Define the record if the Flow needs its data. |
| **Ignore empty records** | Skips records with no data. |
| **Ignore invalid lines** | Designer saves this choice. Use the specific record, field and conversion settings above to control how the text reader handles an error. |

### Record layout

| Property | Effect |
| --- | --- |
| Name / Record Position | Name each dataview and set the order of the record types. |
| Record ID | Identifies the type of line, such as a header or detail. Match the characters the sender puts in the file. |
| Field order / Field Size | For fixed-width data, enter the fields in file order and set each width. For delimited data, use the input column order. |

## Design the record model

1. Attach a test [File Connection](../../connections/file/index.md) that points to sanitised samples.
2. Select delimited or fixed-width processing and set the exact encoding and boundaries.
3. In **Design**, create a dataview for each record type and stable record identifier.
4. For delimited records, order fields exactly as supplied. For fixed-width records, define non-overlapping positions, lengths and data types.
5. Model header/detail/trailer relations where applicable.
6. Test minimum, maximum, blank, null, quoted-delimiter, embedded-line-break, invalid-number and encoding cases.
7. Write a sample and compare bytes—not only visible text—with the agreed contract.

At runtime, `FileNo` starts at `1`; the engine calculates fixed-length size and owns parser/writer state. These are runtime values, not settings to edit. Changing field order, position, size, type or record identifier can break every consuming Flow, Map and Report. Use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing a shared Definition.
