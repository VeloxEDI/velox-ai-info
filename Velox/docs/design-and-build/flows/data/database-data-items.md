---
title: "Database Flow data items"
description: "Configure DB Definition references, Connections, criteria, runtime selection and transaction scope for Flow database data."
sidebar_position: 20
classification: public
status: approved
owner: Cam Hart
keywords: [Flow data, DB Definition, parameters, transaction, Allow DB Change]
---

Select a shared [DB Definition](../../data-definitions/database-definitions.md) to make its fields available inside this Flow. Give the data item a name that shows its role, such as **Orders to send**.

<span id="properties"></span>

## Technical reference

| Setting | Default | Effect |
| --- | --- | --- |
| **Data Item** | New DB Definition Item | Flow-local name shown in source/destination selectors and logs. Name the role, not only the Definition. |
| **Definition** | Empty | Stable module reference to the DB Definition. A missing or archived reference prevents the item from opening. |
| **Source type** | Database | Identifies the item as database-backed and controls which step selectors can use it. |
| **Parameters** | Definition-dependent | Criteria values derived from designed dataview/table/field metadata. Values can contain supported tags and must match the field type. |
| **DB Connection** | From the Definition | Lists the database connections used by this data item. Check which connection is selected for this Flow before you run it. |

The selected Definition can expose one or more DB Connection child links. A newly created DB Definition may initially include `_Data`; inspect the actual child link and do not assume it identifies the intended environment.

### Parameter editor

| Property | Effect |
| --- | --- |
| Description | Names the parameter in the Flow so the person running it can recognise the value. |
| Code | Identifies a named parameter. For a search criterion, the editor shows the dataview path instead. |
| Dataview path | Shows which dataview, table and field the search criterion applies to. |
| Type | Selects the input format, such as an integer, date, text or Boolean value. |
| Value | Supplies the actual input for the selected field or parameter. Use a value that matches its type. |

## Transaction behaviour

Opening or writing database data can start transactions on Connections associated with the Definition. A Custom SQL step explicitly starts one; saving DB Definition data can start one when master data exists. At the end of a live attempt, Velox commits these changes if the Flow succeeds and requests rollback if it fails. Test mode requests rollback.

This boundary does not roll back files, commands, remote APIs or already registered Transport work. A shared Connection may also disable transactions. Review both the data item and its [DB Connection transaction settings](../../connections/database/index.md#advanced-settings).

## Configure and verify

1. Add **DB Definition** data and choose the tested Definition.
2. Give the item a role name such as `Orders source` or `ERP destination`.
3. Confirm the Definition's Connections and every parameter value.
4. Check that the selected connection points to the intended Test database.
5. Assign the item only to compatible Flow steps.
6. Test no rows, one row, multiple rows, nulls, boundary values and an expected database failure.
7. Verify commit/rollback in the database and inspect the Flow log.

Do not put credentials in criteria values. Before changing a shared Definition or Connection, use [Check Usage](../../../administer-velox/modules-and-folders/index.md) and retest all dependent Flows.

## Additional AI Info

Trace the Flow data item to its Definition, then to the connection and database selected in the target environment. For a question about a stored row, distinguish a row visible in the working dataset from one seen through an independent database read after the Flow completed.
