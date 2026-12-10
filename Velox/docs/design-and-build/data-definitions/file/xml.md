---
title: "XML definitions"
description: "Configure XSD loading, validation, schema roots, namespaces, null handling and XML output in a Velox File Definition."
sidebar_position: 30
classification: public
status: approved
owner: Cam Hart
keywords: [XML, XSD, namespace, DTD, File Definition, validation]
---

Use an XML File Definition to read or write elements and attributes. Start with the agreed XSD and a sample XML file. Check the namespaces as well as the data values in a generated file.

Check the configured length of each string field used by a Map. On input, an oversized decoded value can be shortened to the field length before the dataset receives it. For a field of length 4, test `A&amp;BCD` and inspect the loaded field as well as the input XML. A successful schema check alone cannot confirm that every character reached the destination.

<span id="schema-and-validation"></span>

## Technical reference

For **File Definition Name**, **File Connection**, **DB Connection**, **Folder** and **Notes**, see [shared File Definition settings](index.md#common-settings-and-actions).

| Setting | Default | Behaviour |
| --- | --- | --- |
| **XSD Schema** | Empty | Select the .xsd file that describes the document. |
| **Schema Location** | Empty | Sets the schema location written in the output document. Designer suggests the XSD filename when you first select the schema. |
| **Target Namespace** | Derived from loaded schema | Namespace obtained from the schema when available. Confirm it after every schema replacement. |
| **Validate XML Document against XSD Schema** | Selected | Enables XML validation against the configured schema. Keep enabled unless the contract explicitly permits unvalidated instances. |
| **Resolve imported / included schemas** | Selected | Allows external references to be resolved. Restrict schemas and runtime access to trusted, controlled resources. |
| **Schema Root Node** | Index `-1`, name empty | Select the root element to use when the XSD offers more than one. Check it again if the XSD changes. |
| **Allow DTD reference in XML instance** | Cleared | Allows the XML reader to process a document type definition (DTD). Keep disabled unless trusted input, network/file resolution and entity-expansion risks have been explicitly accepted. |
| **Fix bad & in XML data** | Cleared | Before validation, opens the input file for exclusive read/write access as UTF-8. It replaces every ampersand with `&amp;`. An existing `&amp;` becomes `&amp;amp;`. Leave it clear for valid XML. If a sender supplies unescaped ampersands, first test a copy and compare the field text. |
| **Create a sample blank XML file** | Button | Writes a sample XML file for the current design to the location you choose. Use it to inspect the document structure. |

`Resolve Externals` defaults to selected while DTD references default to disabled. They are separate controls. External XSD imports/includes can still create availability and trust dependencies; package or host them according to the deployment design.

## Output and namespace settings

| Setting | Default | Behaviour |
| --- | --- | --- |
| **Include "XMLSchema-instance (XSI)" namespace** | Selected | Includes the XML Schema instance namespace. |
| **Include "XMLSchema (XSD)" namespace** | Selected | Includes the XML Schema namespace. |
| **Include XML prolog** | Selected | Writes the XML declaration. |
| **Target NS Prefix** | Empty | Prefix/name paired with the target namespace configuration. |
| **Add namespaces as needed** | Cleared | When selected, emits namespaces where needed rather than using the normal global placement. |
| **Output "xsi:nil" for fields without a value** | Cleared | Serialises eligible null values using `xsi:nil`. Verify nullable/nillable schema rules. |
| **Encode as UTF-16** | Cleared | Uses UTF-16 XML behaviour. Coordinate this with file encoding, prolog and BOM requirements. |
| **Force attribute namespace prefix** | Cleared | Forces prefixes on attributes. |
| **Write BOM marker to file** | Checkbox | Adds a byte-order mark at the start of the output. Choose the value the receiving XML reader expects. |

Abstract, `xs:any` and array assignment lists start empty and store explicit schema-design mappings. Treat them as part of the versioned schema contract.

### Record and field paths

| Property | Effect |
| --- | --- |
| Root Node / Namespace | Together these identify the element that starts each record. Match the namespace URI even if the sender uses a different prefix. |
| Abstract Type | Identifies the schema type associated with the selected element when the schema uses abstract types. |
| Field XPath / Namespace | Identifies the child element or attribute that supplies a field’s value. |
| Create fields as additional nodes | For a repeating individual node, writes another sibling node for the next occurrence. Check with two values so you can see the repeated elements. |
| Insert in Schema Order | Adds the selected fields in schema order. Use this when the receiving schema requires elements in sequence. |

## Configure and test

1. Attach a test [File Connection](../../connections/file/index.md) and load the approved XSD plus representative XML.
2. Select the correct root and inspect the generated dataview hierarchy.
3. Map namespaces, repeating elements, attributes, optional values and nulls deliberately.
4. Validate known-good and known-invalid instances. Confirm the invalid sample fails for the expected reason.
5. Test output against the receiving system or an independent XSD validator, including prolog, encoding, prefixes and null values.
6. Repeat tests after any XSD, root or namespace change.

Do not enable DTDs or broad external resolution to make an untrusted document load. If the schema changes dataview or field identities, use [Check Usage](../../../administer-velox/modules-and-folders/index.md) and retest every dependent module.
