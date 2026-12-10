---
title: "Map sources, targets and mappings"
description: "Configure Map Definition references, view relationships, destination fields, null handling and save behaviour."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [Map source, Map destination, ViewMap, FieldMap, master detail]
---

Select a source Definition and a destination Definition before mapping any fields. Check the affected Map rows after you rename a field or change a record relationship.

<span id="module-and-mapping-properties"></span>

## Technical reference

| Setting | Default | Effect |
| --- | --- | --- |
| View description/mapping | Per destination view | Connects the destination record to the source record that supplies its fields. Choose the matching detail view when a document has repeating lines. |
| **Map Name** | New Map | Names the Map for selection on a Flow step. |
| **Folder / Notes** | Optional | Choose where to find the Map and record its mapping rules. |
| **Source Type / Source Data** | DB Definition or File Definition | Select the Definition whose records and fields the Map will read. |
| **Dest Type / Destination Data** | DB Definition or File Definition | Select the Definition whose records and fields the Map will write. |
| **Field / Type / Size** | From the selected Definition | Shows the field to map, its data type and the length it can hold. Check destination size before copying longer text. |
| **Value** | Sample record | Shows the source value in the selected test record. Move between records to check that the mapping handles different inputs. |
| **Global Script / Field Events** | Object Pascal | Use global code for shared Map logic and the selected event for the calculation or decision that belongs there. |
| **X-Path** | XML or JSON Definition | Shows the path used by the Definition for this field. For XML this is an XPath. For JSON it is the field’s dot path. Use it to distinguish fields with similar names in different records. |
| **Table** | DB Definition | Names the database table for the selected field. Use it to distinguish columns with the same name in joined tables. |
| **Default Value** | Destination field | Shows the default from the destination Definition when one is set. Check it if a destination field has no explicit mapping. |

## Design procedure

1. Select tested source and destination Definitions.
2. Open **Map** and reconcile every destination view with the intended source view.
3. For master/detail data, map parent/child relationships before individual fields.
4. Map required keys and destination fields; leave a field unmapped only when the destination default/null rule is deliberate.
5. Verify data types, size/truncation, nulls, dates/time zones, decimal precision and repeated records.
6. Preserve the current Map before accepting a Definition synchronisation/reset.

Changing or renaming a Definition field can orphan a field-name mapping even when the module FID remains valid. Reopen the Map, compile its events and check the output from a sample run. See [expressions and validation](expressions-and-validation.md) and [runtime troubleshooting](runtime-and-troubleshooting.md).
