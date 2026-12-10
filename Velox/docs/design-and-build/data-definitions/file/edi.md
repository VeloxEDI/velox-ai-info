---
title: "EDI definitions"
description: "Configure EDI segment, element, component and release characters and model segment records in Velox."
sidebar_position: 50
classification: public
status: approved
owner: Cam Hart
keywords: [EDI, segment terminator, element delimiter, escape character, UNA]
---

Use an EDI File Definition to split an interchange into segments, elements and components. Start with the separators in your trading partner’s message guide. The initial settings suit common UN/EDIFACT files.

## Technical reference

For **File Definition Name**, **File Connection**, **DB Connection**, **Folder** and **Notes**, see [shared File Definition settings](index.md#common-settings-and-actions).

| Setting | Default code/character | Effect |
| --- | --- | --- |
| **Segment Terminator** | `39` / apostrophe (`'`) | Ends an EDI segment. |
| **Element Delimiter** | `43` / plus (`+`) | Separates data elements in a segment. |
| **Sub-element / Component Delimiter** | `58` / colon (`:`) | Separates component values within an element. |
| **Escape / Release Character** | `63` / question mark (`?`) | Allows separator characters to appear as data according to the EDI syntax. |
| **Auto-detect Record Delimiter** | Cleared | Detects whether a segment terminator is followed by a line break and uses that combination to find records. A leading `UNA` supplies the segment, element, component and release characters even when this option is clear. |
| **Encoding** | ANSI | Inherited file encoding; set it to the interchange agreement and test extended characters. |
| **Record Delimiter** | Line ending | Chooses how to recognise record boundaries in the file. |
| **Record Delimiter String** | Custom only | Enter the actual separator when you choose a custom record delimiter. |
| **Trim Strings** | Checkbox | Removes spaces from the ends of field values. Leave clear when the spaces carry meaning. |
| **Ignore extra fields** | Checkbox | Allows fields beyond the designed record layout. Define each field whose value the Flow needs. |
| **Ignore truncated field warnings** | Cleared | Suppresses the warning when text exceeds the field size. Increase the defined size if you need the complete value. |
| **Ignore invalid numbers warnings** | Cleared | For number fields that Velox converts from text, a failed conversion gives zero and an information message instead of an error. Check how a zero amount will affect the result. |
| **Ignore invalid date/time format warnings** | Cleared | Suppresses the warning for a value that does not match the field’s date or time mask. Correct the mask if the sender uses a different format. |

Values are stored as integer character codes. Record the visible character and numeric code during peer review so whitespace and punctuation cannot be misread.

### Records and fields in the EDI designer

| Property | Effect |
| --- | --- |
| Name / Record Position | Name each dataview and set its order among the record types. |
| Record ID | Enter the segment identifier used to recognise this record, such as `NAD`. |
| Element Name / Field Name | Use the element name to identify the part of the segment and the field name to identify the value in Velox. |
| Data Type | Select text, a number, a date or the other type required for the element. Use text for identifiers that must keep leading zeroes. |

## Design and verify

1. Obtain the message implementation guide and representative valid/invalid interchanges.
2. Attach a test [File Connection](../../connections/file/index.md) and set the syntax characters exactly.
3. In **Design**, create dataview records for the segments Velox must process and stable fields for their elements/components.
4. Model repetitions, optional segments, loops and envelope/message relationships required by the implementation.
5. Test an escaped separator in the middle of a field. With `?` as release and `+` as delimiter, `A?+B` should produce the single value `A+B`. Verify that the next field still begins at the next unescaped delimiter. Include repeated groups, line endings and non-ASCII text from your interface contract.
6. Generate output and validate it with the trading partner's validator or agreed test service.

Use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing shared segment or field identities.
