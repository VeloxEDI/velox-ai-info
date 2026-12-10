---
title: "Configure a DB Definition"
description: "Define database queries, fields, criteria, parameters and save behaviour"
sidebar_position: 30
slug: /data/db-definitions
classification: public
status: approved
owner: Cam Hart
keywords:
  - "db-definition"
  - "query"
  - "parameters"
---

Use a DB Definition to give Maps, Reports and Flows a reusable set of database fields. Select the DB Connection, then design the query, fields and parameters that supply the data.

<span id="scope"></span>

Use **Design** to select tables, joins and fields. Give the account on the DB Connection permission to read the tables and write any destination rows.

<span id="definition-settings"></span>

## Technical reference

| Setting | Accepted value | Effect and constraints |
| --- | --- | --- |
| **DB Definition Name** | Unique descriptive text | Identifies the Definition wherever it is selected by a Flow, Map, Report or other module. |
| **DB Connections** | One or more existing DB Connections | Makes the selected database endpoints available to the Definition designer. A new Definition adds the default `_Data` Connection when available. |
| **Flag records "as processed" after reading and processing data through this DB Definition** | Boolean / cleared | Enables ID/flag-field update behaviour. Select the dataview and primary key used to identify each row before enabling it. |
| **Field name to flag** | Text / empty | Identifies the field updated after processing. Choose a field that exists on the selected table. |
| **Value to flag as** | Text or expression / empty | Supplies the update value. Check that the value or expression is valid for the target column. |
| **Design** | Opens the data designer | Defines dataviews, database objects or query text, fields, criteria and parameters. |

### Query designer properties

| Property | Effect |
| --- | --- |
| Database / Table / Table SQL Alias | Select the connection and table that supply rows. Use an alias to distinguish tables in joins or repeated uses of the same table. |
| Field / Data Type / Field Size | Select the columns to expose. Maps and Reports see the selected fields with these types and lengths. |
| Field Type / Auto Key Fetch | For a generated key, configure how to fetch the new value after an insert. Choose the expression for your database so detail rows receive the right parent key. |
| Flag “As Processed” on this table / Table Name | Choose the table whose source records Velox can mark after processing. Check the Definition’s field and flag value before enabling this for live rows. |
| Allow Magic Links | Allows the designer to create links between matching master and detail fields. Check the resulting relationship with two different master records. |
| Search criteria / Order | Use criteria to restrict the rows returned. Set the order when later processing depends on row sequence. |

## Dataview design

A DB Definition can contain multiple dataviews and can make multiple DB Connections available to them. Give every dataview and field a stable, meaningful name because Maps, Reports and Flows can refer to those names.

Within **Design**:

1. Select the intended DB Connection for each database-backed dataview.
2. Select database objects or enter query logic appropriate to that connection.
3. Expose only the fields needed by consuming modules.
4. Define criteria and parameters rather than embedding environment-specific values in reusable query text.
5. Confirm field data types, sizes and null behaviour against representative test data.
6. Save the design, then save the DB Definition.

## Example

An order-processing Definition might expose an `Orders` dataview with fields such as `OrderNumber`, `OrderDate` and `Status`, plus an `OrderNumber` parameter. These names are illustrative; use the reviewed names and types from your database contract.

## Constraints and failure behaviour

- A DB Definition without a DB Connection cannot open its database-backed dataviews. Velox reports that no DB Connections are configured for the Definition.
- A successful [DB Connection](../connections/database/index.md) test does not validate query permissions, object names, field mappings or representative data.
- Criteria and parameters must be tested with empty, null, boundary and unexpected values that are valid for the business contract.
- Changing a dataview or field name can break consuming modules. Use dependency checking and retest all consumers before saving a shared-definition change.
- Enabling flag behaviour without a dataview configured for flagging produces a configuration error. Test the field, value, primary-key selection and write behaviour in a disposable or controlled database transaction.
- A new Definition may add the `_Data` DB Connection when that default module exists. Verify the selected child links rather than assuming `_Data` targets the intended environment.

:::caution Database writes
Definition settings and consuming modules can update data. Use a test database, verify the runtime identity and have an approved recovery method before testing writes.
:::

## Related references

- [Data Definition concepts](definition-concepts.md)
- [Configure a DB Connection](../connections/database/index.md)
- [Connection concepts](../connections/connection-concepts.md)
- [Common Data Definition properties](common-definition-properties.md)
