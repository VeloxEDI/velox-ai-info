---
title: Velox configuration schema reference
description: Source-backed configuration fields, dependency direction, log boundaries and versioned extensions.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
---

# Configuration schema reference

This reference describes source contracts, not a complete deployed DDL snapshot.
Core schema creation is a sequence of versioned Delphi operations, not a single
fresh SQL file. Verify live metadata, the executable and `VX_VERSION` together.

## Base module storage

`TVxSQL.CreateTable_Data` creates the required `FID` GUID field. The companion
`AlterTable_Data` builds the common module metadata and payload fields:

| Field | Source storage declaration / meaning |
|---|---|
| `FID` | Required GUID identity; the base module table's primary identity. |
| `FOLDERFID`, `PARENTFID` | GUID references with different navigation/parent meanings. |
| `MODULENAME` | String, length 255 in the base builder. |
| `PRODREVISION`, `TESTREVISION` | Integer revision pair. |
| `ACTIVE`, `ARCHIVED` | Boolean flags, with base defaults 1 and 0. |
| `TAGS`, `CHANGENOTE` | String metadata, base length 255. |
| `DESCRIPTION` | Memo/text metadata. |
| `MODULETYPE` | Persisted component class/type string. |
| `MODULE` | Graphic/blob serialised module field. |
| `CREATEDDATE`, `UPDATEDDATE` | Date/time metadata; base creation default uses `GETDATE()`. |

These Delphi field types are logical declarations. Physical SQL types vary by
provider and migration history. Do not apply MSSQL syntax or byte-length rules to
SQLite blindly. Some specialised table builders/history add fields later rather
than using exactly the same initial definition.

`AlterTable_DataModule` adds `DATAMODULE` for applicable DB/file definitions;
`AlterTable_DataReport` adds `REPORTMODULE` for reports. An export must include the
corresponding supplementary content, not only a list-row projection.

## Searchable extensions

Versioned upgrades add searchable module metadata. Source examples include:

- `VX_ACTION`: execution/schedule/monitor and REST metadata. Read the source's
  exact spellings, including legacy names such as `RESTSUCCCESS`; do not silently
  rename persisted columns or infer a whole Flow from these indexed fields.
- `VX_MAP`: `SOURCEFID`, `SOURCETYPE`, `SOURCENAME`, `DESTINATIONFID`,
  `DESTINATIONTYPE`, `DESTINATIONNAME`.
- `VX_FILECON`: `COUNTER` in the version 300 source.
- `VX_TRANSPORT`: `DIRECTION`, then further operational/index fields in later upgrades.
- `VX_SETUP`: selected path/API/web fields; the full General Setup remains a module.
- `VX_VARIABLE`: `CODE` and its lookup index.

This is a discovery map, not an exhaustive list of every field in every upgrade.
Inspect `vxDBUpdateVersion.pas` and live metadata before constructing a field list.

## Dependency index

`VX_RELATION` is a special table with an auto-increment numeric `NUM` key. It stores
`PARENTFID`, `PARENTTYPE`, `PARENTNAME`, parent folder/archive metadata, and
`CHILDFID`, `CHILDTYPE`, `CHILDNAME`, child folder/archive metadata, with a creation
timestamp. `TvxModule.SaveChildRelation` stores references from a parent that uses
a child. Module saves refresh the relevant entries.

`used_by` asks for parents of a child; `uses` asks for children of a parent.
Repeated or indirect references and archived modules are relevant to analysis.
The index is metadata, not the complete serialised object graph. A GUID match alone
does not identify which module table/class to load. `VX_REFS`, where encountered
in sync/maintenance code, must not be assumed to be the authoritative live relation
index or a replacement for `VX_RELATION`.

## Execution logs and retry extensions

The migration source defines `VX_LOG`, `VX_LOG_FILE`, `VX_LOG_FILE_LINK`,
`VX_LOG_ITEM`, `VX_LOG_TRANSPORT`, `VX_LOG_TRANSPORT_LINK`, `VX_LOG_SQL`,
`VX_LOG_TRACE`, `VX_LOG_TAG` and later retry/error structures. These are execution
storage, not business transaction tables. They can have numeric `NUM` identities
and different link fields from configuration modules. Use dedicated log tools
and inspect the exact table before joining it.

Version 311 source includes retry/error support, with `VX_LOG_RETRY` and
`VX_LOG_ERROR`; log retry references can be nullable for historical or non-retry
executions. The source notes that definition/log links can be logical because
configuration and logs may live in different databases. Do not invent enforced
cross-database foreign keys or derive retry state from a VxData event flag.

## Version and save lifecycle

`VX_VERSION.VERSION` identifies the core schema expected by the executable. It is
not the VxData `System_Version` major/minor value. Read failures are not version zero.
Use the product upgrade path rather than directly writing version markers.

The module save path persists relational metadata and the module template,
refreshes dependency information, and attempts an outbound file mirror before the
database commit. File failures do not roll back an otherwise successful database
save. Git work follows a committed, successfully mirrored save under the configured
policy. File/Git errors must therefore be diagnosed separately from database errors.
Direct file changes do not become configuration merely because they resemble `.cfg`
exports. Source authority is `vxModule.pas` and `Classes/Tools/vxConfigFiles.pas`.

Return to [the managed configuration profile](profile.md).
