---
title: "JSON definitions"
description: "Configure sample-driven JSON structure, root shape, paths, arrays and null output in a Velox File Definition."
sidebar_position: 40
classification: public
status: approved
owner: Cam Hart
keywords: [JSON, JSON Root Type, array, object, File Definition]
---

Enter a sample JSON document under **JSON Schema** to build its records and fields. The same Definition can write records back to JSON. If a partner requires formal schema validation, check the output against that schema.

<span id="configuration"></span>

## Technical reference

For **File Definition Name**, **File Connection**, **DB Connection**, **Folder** and **Notes**, see [shared File Definition settings](index.md#common-settings-and-actions).

| Setting | Default | Runtime/design effect |
| --- | --- | --- |
| **JSON Schema** | Empty | File path or string processed with `<DEFAULTDIR>` substitution and loaded as a JSON sample by the outliner. Use sanitised representative content. |
| Record type in **Design → Records** | Choose for each dataview | Use **Array** for a list and **Object Array** for records stored under property names. The master dataview supplies the output document shape when the definition has no explicit root type. |
| **Output "null" for fields without a value** | Cleared | Select when the receiving system requires explicit JSON nulls. Compare an empty value with an omitted property in the output. |
| **Encode as UTF-16 / Write BOM marker to file** | UTF-8, BOM cleared | Select UTF-16 only if the receiving system requires it. **Write BOM marker to file** adds a byte-order mark. Verify accented characters and the first bytes of a test output. |
| Numeric field type | Choose for the source values | Use **Largeint** for signed 64-bit integers. Verify a value above 2,147,483,647 survives a read and write as a JSON number. Keep identifiers with leading zeros as strings. |

### Record and field paths

| Property | Effect |
| --- | --- |
| Root Path | Select the JSON property or array that supplies this dataview’s records. Choose the repeating level for detail rows. |
| JSON Type | Describes the shape at that path. Use Array for a list and Object Array for records stored under property names. |
| Field Path | Selects the property that supplies the field value. Check nested paths with two different records. |
| Insert in Schema Order | Adds fields in the order found in the sample structure. Check which optional fields the sample contains. |

## Model the payload

1. Choose samples that include every optional property, each array shape, nulls, empty arrays/objects, minimum and maximum values, and representative Unicode text.
2. Attach a test [File Connection](../../connections/file/index.md), select the sample, and open **Design**.
3. Create stable dataviews for nested/repeating structures and fields with reviewed types.
4. In **Records**, choose the record type and root for each dataview. Link each detail to the record that actually contains its JSON.
5. Test both a single logical record and multiple/repeating records.
6. Compare generated output with the receiving contract, including property names/case, nesting, array cardinality, numbers versus strings, explicit nulls and encoding.

The outliner can only infer structures present in its sample. A field omitted from the sample may never enter the design, while a single-item array may conceal cardinality issues. Keep a governed sample suite outside production inbound folders.

## Choose a date representation

For a timestamp such as `"2026-01-15T08:30:00Z"`, the sample designer recognises the extended ISO form as **Default**. **Unix** recognises wrapped milliseconds, such as `"/Date(1000)/"` or `"date(1000)"`. The writer emits `"date(1000)"` for one second after the epoch. A bare JSON number has a different shape. If the receiver requires a particular timezone suffix or wrapper, compare the actual written string with its contract.

## Read records keyed by property name

For `{"items":{"001":{"qty":2},"A.2":{"qty":5}}}`, the two records live under the property names `001` and `A.2`. Choose **Object Array** when your release offers it on the **Records** tab.

1. Set the record root to `items`. Selecting `items.001` would bind the view to a single sample member.
2. On **Fields**, map a string field to `$key` and a numeric field to `qty`. The key field holds the literal property name, including dots and leading zeros. For a keyed scalar such as `{"001":2}`, map the number to `$value`.
3. Read the sample in Test. Expect two rows, with keys `001` and `A.2` and quantities 2 and 5. For nested detail arrays, select the child array inside the sample member and link that child dataview to the keyed record.
4. If your release writes Object Arrays, reopen the saved Definition and write the same two rows. Each key must be non-empty and unique within its parent. A scalar member can have a value or an object can have fields and children. Combining both shapes in one member fails.

If the log reports a duplicate key, inspect rows under the same parent. The writer assembles the document before opening the destination, so a transformation failure can leave an earlier file at that path. Check its timestamp and the current Flow log before treating it as new output.

## Validation and failure policy

Use independent contract tests when the interface specifies JSON Schema; Velox's current JSON setup is sample-driven rather than a runtime JSON Schema enforcement point. Do not enable shared options that ignore extra fields, invalid numbers or truncation merely to accept an unexpected producer change. Use [Check Usage](../../../administer-velox/modules-and-folders/index.md) before changing paths or types referenced by other modules.

## Additional AI Info

When a sample contains several records, record whether the record root is an array or an object with named child entries. Test with two distinct entries. Compare their keys, values and resulting row count. A path that selects one sample child can appear correct until the second record is checked.
