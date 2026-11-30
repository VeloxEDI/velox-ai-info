---
title: VxData business database (_Data)
description: Velox-managed knowledge of the Velox Data Platform, transaction grain, keys, statuses and integration boundaries.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
profile_id: _Data
provider: mssql
required_columns: dbo.Party.Num,dbo.Party.Id,dbo.Order_Hdr.ICNum,dbo.Order_Hdr.PartnerNum,dbo.Order_Line.OrderHdrNum,dbo.System_Version.Major
---

# VxData business database

## Role and applicability

VxData, the Velox Data DB or Velox Data Platform, stores standardised business data
processed by Velox integrations. `_Data` is its built-in DB Con. Its physical
server/database name is configurable. The schema in `velox-data/1. Database` is
SQL Server. Normal DB Cons can also match this profile's schema fingerprint.

The built-in `_Data` identity defaults directly to this Velox-managed profile. A
default link establishes the configured role, not connectivity, installed version
or a successful integration. `_Data` and `_Config` do not offer local Markdown
editing. Customer-specific knowledge on ordinary DB Cons remains separate.

This is initial source-reviewed knowledge, not a runtime-tested installation or
customer workflow specification. Verify live schema, version, permissions and
extensions before relying on details or deciding what a business state means.

## Resolve the meaning of Velox Data

**VxData / Velox Data DB** means this relational business database.
**Velox Data Folder** means the standard filesystem root `C:\ProgramData\Velox`.
`Data\Velox\Database`, `Schema`, `Files`, `Config` and `Resource` beneath it are
folders/files, not database names. Another application-data root can be configured.
`_Config` / VX_Config instead stores Velox configuration.

Use context: SQL/tables/orders/party rows imply the DB; path/file/XSD/folder operations
imply the folder. Resolve any remaining target ambiguity before an action. Never
interpret a filesystem path as a connection identifier.

## Start with grain and scope

Most business entities use integer `Num` keys; many also have a GUID `Id`. These
are distinct from configuration module `FID` values. A code, order number or party
name is not automatically globally unique. Verify declared unique/primary keys
and the relevant application, partner and party scope.

| Domain | Main tables and row grain |
|---|---|
| Integration context | `Application`, `Interface`, `Partner`, `Source` and their scoped associations. |
| Received interchange | `Interchange`: one interchange; business headers can reference it through `ICNum`. |
| Parties | `Party`, with separate address/contact/role/code rows. |
| Products | `Product`, `Product_Uom`, `Product_Qty`, `Product_Partner`, `Product_Party`, `Product_Price`; each has its own grain. |
| Orders | `Order_Hdr`, `Order_Line`, consignee, batch and serial details. |
| ASNs | `ASN_Hdr`, `ASN_Package`, `ASN_Line`, consignee and batch details. |
| Invoices | `Invoice_Hdr`, `Invoice_Line`, order/party/context references. |
| Shipping | `Shipment_Manifest`, `Shipment_Hdr`, `Shipment_Line`, POD and tracking families. |
| Other transactions | `Remittance_Hdr`/`Remittance_Line`, `Adjustment_Hdr`/`Adjustment_Line`, `Booking`, `PreAdvice`, `ContainerMove`. |
| Processing support | Family event/issue tables, `Event_Type`, `Issue`, mappings, uploads, web hooks and `VeloxFlow`. |
| Schema identity | `System_Version`; not core Velox's `VX_VERSION`. |

See [the complete fresh-schema catalogue](schema/index.md) for table columns and
declared constraints, grouped by source SQL file. It contains metadata, not secrets
or business rows. Linked topic files require repository access; the context tool
returns this profile body, not every linked schema page automatically.

## Core relationships and join hazards

- `Order_Line.OrderHdrNum` has a declared FK to `Order_Hdr.Num`. Header `ICNum`
  is a logical interchange reference, but the reviewed `Order_Hdr` creation does
  not declare an FK for it. `PartnerNum` and `AppNum` provide integration context.
- `Invoice_Hdr.OrderNum` references an order. This does not establish a one-to-one
  relationship. `Invoice_Line` has its own parent column: inspect its exact name.
- `Shipment_Hdr` has a manifest reference in `ManifestNum` and an order reference
  in `OrderNum`. Shipment lines and events have distinct parent columns.
- `Party_Code` scopes codes to applications; `Partner_Code` scopes alternative
  partner codes to applications. Do not join on unqualified `Code` alone.
- Party role tables such as `Party_Company`, `Party_Customer`, `Party_Location`
  and `Partner_Party` express different relationships; `Party` alone is not a role model.
- `VeloxFlow.ActionFID` points to a configuration action GUID. Event `ActionId` and
  `LogId` are tracing references. Resolve their target configuration/log environment.

Joining two one-to-many children multiplies rows. A header joined to lines and
events repeats both. Aggregate children separately at the required parent grain,
or use `EXISTS` for filters. Do not sum header totals once per line. Similar column
names are not evidence of a foreign key; consult declared constraints and live metadata.

## Status is not one universal state

The shared `Status` reference seeds 0 NotSet, 1 Success, 2 Warning, 3 Issue,
4 Duplicate, 5 Cancelled, 6 Error, 7 Test, 8 Highlight. Business `StatusNum` uses a
domain-specific table instead. Fresh `Order_Status` seeds 1 Ordered, 2 Responded,
3 Changed, 4 Confirmed, 5 Delivered, 6 Invoiced, 7 Cancelled. Thus the number 7
has different meanings in these two columns.

Event `Handled` is a third independent state. Read live lookup rows and the actual
Velox configuration before labelling anything pending, sent, posted, acknowledged
or ready to retry. A business `Status = 7` does not select the Test configuration
environment or prove a row is safe to modify.

## Event and issue processing

Family-specific event/type/issue tables are not uniform. Many event tables use
`EventNum`; headers and lines commonly use `Num`. `Interchange_Event` has a distinct
shape. Inspect exact parent/key columns rather than extrapolating a naming pattern.

`Event_Type` seeds categories such as ReceiveCompany, SendCompany, SendPartner and
notifications. Family event-type tables can map business type/status to event types.
Their presence does not prove a Velox Flow is scheduled or listening.

`Trigger_Core.sql` contains `INSTEAD OF INSERT` triggers suppressing a new event
when an unhandled row already exists for the same family parent and event type.
The parent differs by family. SQL success does not prove that a new event was
stored. These triggers do not establish universal exactly-once or batch deduplication.
The same file includes party/product triggers populating product quantity
relationships; inspect their effects before reasoning about writes.

Issues link transaction records to the shared `Issue` catalogue and may include
per-record descriptions. A business issue, an event and a core execution-log outcome
are separate records. Changing a header status does not necessarily resolve an issue.

## Quantities, money, revisions and time

Orders contain original/application/calculated/confirmed variants including
`Qty`, `QtyApp`, `QtyCalced`, `QtyConfirmed` and corresponding price/total fields.
Choose a business measure only after confirming which process populates it and how
it is used. Carry currency context, establish tax/rounding rules and verify units
through `Uom`, `UomUnits`, product UOM and scoped mappings. Field names alone do not
prove that a value includes GST or uses a base currency.

`Revision`, `RevisionApp`, `RowHash` and `TranHash` are not a universal idempotency
contract. Many dates are SQL `DATETIME` with `GETDATE()` defaults and no stored
timezone. The schema does not establish UTC; confirm server/integration conventions.

## Inspection and future integration review

1. Confirm DB Con, explicit Production/Test environment, server/database and role.
2. Inspect `System_Version` and live metadata. Use metadata tools where the MCP
   rejects system-catalog SQL.
3. State result grain and application/partner scope before joining tables.
4. Verify exact keys, nullable relationships, status/type lookups, currency and units.
5. Use narrow parameterised reads, limits and deterministic ordering. Avoid exporting
   complete customer transactions or personal data for a schema investigation.
6. Review defaults, constraints, triggers and integration ownership before any
   separately authorised change. A successful SQL operation is not proof of a
   successful business outcome or exactly-once external message delivery.

`WebHook`, `Setting`, `User`, identity and token tables may contain secrets or
personal data. Schema documentation is not permission to read their contents.
Generic SQL MCP tools deliberately protect several such objects.

Later work must inspect approved Velox Flows, Maps and DB Definitions to establish
actual data ownership, processing transitions, idempotency and recovery. The schema
repository contains no customer configuration package. Capture findings in
`velox-kb`; publish only reusable, public facts in this shared profile.

## Build scripts, upgrades and evidence

`1. Database/_Master.sql` orchestrates a SQLCMD fresh build. Its scripts drop/recreate
objects: they are not an upgrade path for an existing database and must not be run
against an existing/customer database during discovery or testing. The default setup
script contains placeholders. `2. Upgrades` is the separate incremental source;
this profile does not authorise running it. VxXML files in `3. Velox Schema` and
JSON representations are related contracts, not interchangeable relational storage.

The reviewed fresh `Table_System_Version.sql` seeds version 1.19. Installed databases
can differ; earlier notes mentioning 1.18 are not evidence of the present source seed.
Read the live version and deployment history before choosing an upgrade path.

`Upgrade v1.20 - Order Info.sql` is also present and adds fields already visible in
the fresh table files. Therefore the 1.19 marker alone is insufficient to establish
fresh/upgrade parity. The upgrade source writes its version near the start; its
marker is not proof that all later statements succeeded. Review actual columns,
constraints and deployment outcomes before planning a change.

The current fresh master includes `Table_Test.sql` with `Test_Order`,
`Test_Order_Line` and `TestNull`. These are fixture/demo-oriented structures, not
evidence of a customer's business processing. Their inclusion is documented by the
catalogue; no test-data statements were executed. `Function_Tidy_ForeignKeys.sql`
is currently empty and does not repair missing logical relationships automatically.

See [read-only investigation recipes and testing handoff](operations.md) for the
next review sessions. This profile is the starting point, not a tested workflow.

Reviewed on 30 November 2026: active scripts included by `velox-data/1. Database/_Master.sql`,
including table, trigger, view, helper and index files; plus core `vxDBCon.pas`,
`vxCon.pas` and SQL MCP source. No schema, upgrade, demo, cleanup or customer-data
script was executed for this knowledge work.
