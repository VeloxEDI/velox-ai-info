---
title: "Velox data-format reference"
description: "Compare database, flat, XML, JSON, EDI, Excel and stream use"
sidebar_position: 50
slug: /advanced/data-format-reference
classification: public
status: approved
owner: Cam Hart
keywords: [data-format, xml, json, edi]
---

Choose a File Definition that matches the incoming file or the format your receiver expects. Check a sample before mapping any fields.

| Format | Configuration owner | Structure/options to verify | Runtime boundary |
| --- | --- | --- | --- |
| Database | DB Connection + DB Definition | Provider/method, query/table/fields, parameters, key/update rules, SQL dialect | Driver architecture, identity/permissions, pool and transaction/isolation behaviour are deployment-specific |
| Delimited/fixed text | Flat File Definition | Encoding/BOM, delimiter/fixed positions, quote/escape, line ending, header/footer/record layout, invalid-data policy | Test empty/null/short/long/quoted/newline fields and round-trip output |
| XML | XML File Definition | Root, namespace, element/attribute mapping, schema and validation settings | Generated XSD requires review; external resources/DTD resolution create a security boundary |
| JSON | [JSON File Definition](../design-and-build/data-definitions/file/json.md) | Choose an array for a list or Object Array for records keyed by property name. Verify field paths, nulls, numbers and output encoding. | Design reads a sample instance. Verify formal schema requirements separately. |
| EDI | EDI File Definition | Standard/message/version, segments/composites, separators/terminators, release/character code and partner profile | A generic format option does not certify a partner implementation/version |
| Excel | Excel File Definition/template | Workbook/template, sheet/range, headers/types/formulas, row/column layout and password | Provider/architecture and template availability must be tested on the runtime host; workbook password is sensitive persisted configuration |
| Stream/request body | REST request/response Definition or script | Content type, charset, body schema and status/error contract | Gateway forwarding, size/time limit and generated OpenAPI alignment must be verified |

## Cross-format rules

- Define null, empty, missing, invalid, duplicate and extra-field behaviour explicitly.
- Preserve encoding and line-ending expectations; a visually correct sample can still contain different bytes.
- Use sanitised representative minimum, typical, maximum and malformed samples.
- Test both reading and generated output when Velox writes the format.
- Treat ignore/continue options as controlled business decisions, not convenient error suppression.
- Open the result with the receiving application. Check one record with a missing value, special character or repeating line.

For text files, select the encoding specified by the sender or receiver. For Excel, test creating a workbook separately from updating one. For keyed JSON, check that the output retains distinct keys even when two values match. For XML and EDI, check escaped characters and fields with a configured length limit.

- [File Definitions](../design-and-build/data-definitions/file/index.md)
- [Maps](../design-and-build/transformations-output/maps/index.md)
- [REST Flows](../design-and-build/apis-and-openapi/rest-flows.md)
- [Configuration-field index](configuration-field-index.md)
