---
title: Velox configuration database (_Config)
description: Velox-managed knowledge for the configuration database, module persistence and supported inspection workflows.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
profile_id: _Config
provider: mssql
required_columns: dbo.VX_ACTION.FID,dbo.VX_ACTION.MODULE,dbo.VX_DBCON.FID,dbo.VX_SETUP.FID,dbo.VX_VERSION.VERSION
---

# Velox configuration database

## Role and applicability

`_Config` is the built-in DB Con for the selected Velox configuration database,
often described as VX_Config or VxConfig. Its physical database name is configurable.
It stores the configuration loaded by Designer and the services: Flows/actions,
connections, definitions, Maps, transports, setup, variables and relationship metadata.
It is distinct from VxData business transactions and the Velox data folder.

Velox manages this profile. The built-in `_Config` identity defaults to this folder
in both Production and Test. A default link identifies the configured role; it does
not prove reachability, installed schema version or business correctness. An ordinary
DB Con can match the SQL Server fingerprint above; its name alone proves nothing.
The built-in `_Config` and `_Data` do not offer local Markdown editing.

This is source-reviewed starting knowledge, with executable build and runtime
verification pending. The core source also supports SQLite configuration targets.
The default association still applies there, but the `dbo` fingerprint and SQL
Server-specific examples must not be treated as SQLite SQL. Inspect live metadata
and `VX_VERSION.VERSION` before applying version-specific statements.

## Database versus folder terminology

- **Configuration DB / VX_Config / `_Config`:** saved Velox configuration.
- **VxData / Velox Data DB / `_Data`:** the business database in
  [the managed data profile](../_Data/profile.md).
- **Velox Data Folder:** `C:\ProgramData\Velox` in the standard installation.
  `Config`, `Files`, `Data`, `Schema` and `Resource` beneath it are filesystem paths.
  An alternative application-data root can be configured.

Infer the meaning from context: tables/SQL/transactions mean the database;
files/paths/folders/XSDs mean the folder. Resolve any remaining target ambiguity
before an action. A filesystem path is not a database connection identifier.

## Configuration table map

| Table | Row meaning |
|---|---|
| `VX_ACTION` | Persisted action/Flow module; nested action configuration can live inside its serialised module. |
| `VX_DBCON` | Database connection module; its target can be any supported database. |
| `VX_DBDEF` | DB Definition and supplementary definition content. |
| `VX_FILECON` | File connection module. |
| `VX_FILEDEF` | File definition and supplementary definition content. |
| `VX_MAP` | Map module, with searchable source/destination metadata. |
| `VX_TRANSPORT` | Transport module and direction/operational metadata. |
| `VX_REPORT` | Report definition and supplementary report content. |
| `VX_FOLDER` | Configuration navigation folder. |
| `VX_SETUP` | General Setup module and selected indexed fields. |
| `VX_VARIABLE` | Variable module; `CODE` supports lookup. |
| `VX_RELATION` | Saved referencing-parent to referenced-child dependencies, including name/type/archive snapshots. |
| `VX_VERSION` | Core configuration schema version; not VxData `System_Version`. |

The module's `MODULETYPE` identifies its concrete class. The table name alone does
not determine every subclass or nested component. See [schema reference](schema-reference.md).
The MCP context returns this profile body; linked reference pages require repository
access and are not automatically embedded in every response.

## Common fields, identity and dependencies

`FID` is a configuration module's GUID identity. It is not the integer `Num` used
by most VxData business entities. `MODULENAME` is mutable display text; do not use it
as an immutable identity. `FOLDERFID` is a navigation-folder reference, whereas
`PARENTFID` describes a separate parent relationship.

Common fields also include `PRODREVISION`, `TESTREVISION`, `ACTIVE`, `ARCHIVED`,
`TAGS`, `CHANGENOTE`, `DESCRIPTION`, `MODULETYPE`, `CREATEDDATE` and `UPDATEDDATE`.
Archived and disabled are different states. Revision metadata is not a replacement
for explicit environment selection and is not a VxData transaction revision.

`MODULE` holds serialised configuration. Searchable columns are not a complete
replacement for it. `DATAMODULE` and `REPORTMODULE` supply extra content for
applicable definitions/reports. Do not assume payloads are plain SQL text or that
all historical binary/text/JSON representations are interchangeable.

In `VX_RELATION`, `PARENTFID` is the referencing module and `CHILDFID` the referenced
module. Include type information when resolving children across different module
tables. Relationships can include indirect dependencies and archived objects.
Prefer `get_module_dependencies` to guessing a universal join to `VX_ACTION`.

VxData `VeloxFlow.ActionFID` is a GUID link to a Velox action. Business event
`ActionId`/`LogId` fields are tracing references, not generic VxData integer keys.
Resolve the correct configuration/log database and environment before following them.

## Environment and log boundaries

Select Production or Test explicitly. `_Config` resolves the selected environment's
active connection; a display name or business `Status = 7` does not select Test.
Velox uses separate config/log/data abstractions (`SQLC`, `SQLL`, `SQLD`). In the
reviewed `vxCon.pas`, `SQLL` delegates to `SQLC`, so `VX_LOG*` can currently be
physically co-located. Keep the roles separate rather than assuming that all
deployments or future implementations share storage. Use log-specific tools for
logs, errors and retry state. Core log outcomes are not order/invoice business statuses.

## Reading and changing configuration

Use the configuration repository for analysis when current MCP guidance directs
it; the live database remains authoritative and can contain unpushed changes.
Use module list/get and dependency tools for structural inspection, and obtain the
persisted revision before an authorised edit. Apply changes through Designer or
dedicated configuration tools within their environment, validation and approval
contracts. Verify persisted state and any service refresh independently of file/Git success.

Do not implement a configuration change by editing module bytes, relationship rows,
revision fields or indexed shadow columns with generic SQL DML. Normal saves
coordinate module relations, validation, revisions, environment, file mirrors and
Git. A database save can succeed while a file/Git operation fails; inspect the
separate results before retrying.

Configuration `.cfg` mirrors are outbound copies; external file edits are not
automatically imported. A direct module export and an importable configuration
template use different envelopes. Connection/setup/module data may contain protected
credentials or sensitive settings: use sanitised, narrow tool output and do not
copy payloads or customer configuration into public knowledge.

## Versioning and future review

`Classes/GUI/vxDBUpdateVersion.pas` owns core schema changes; `vxDBUpdate.pas`
selects upgrade workers. Current source includes version 311 changes and an empty
312 template, while `Classes/Tools/vxConstant.pas` currently sets required
`MajorVersion = 310`. A later class is not necessarily required, released or applied.
This is not the installed version of a customer database.
`Classes/vxDatabaseVersion.pas` reads and checks the live schema version. Never mark
an upgrade complete by directly changing `VX_VERSION`.

Later review will connect actual approved Velox configuration to VxData integration
behaviour. Schema knowledge alone cannot establish customer mappings, event
ownership, idempotency or a correct repair action. Capture findings in `velox-kb`,
then add public reusable facts here without exposing customer-specific material.

## Source evidence

Reviewed on 30 November 2026 without opening/modifying a live database:
`velox/Classes/vxModule.pas`, `vxDBCon.pas`, `vxCon.pas`, `vxSQL.pas`,
`vxDatabaseVersion.pas`, `Classes/GUI/vxDBUpdateVersion.pas`, `vxDBUpdate.pas`,
`Classes/MCP/vxMCPModuleTools.pas`, `vxMCPConfigWriteTools.pas`, `vxMCPSQLTools.pas`
and `Classes/Tools/vxConfigFiles.pas`.
