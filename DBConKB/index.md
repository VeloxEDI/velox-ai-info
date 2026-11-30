---
title: Shared database knowledge catalogue
description: Public Markdown profiles used by Velox SQL MCP automatic database detection.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
profiles: myob-exo,_Config,_Data
profile_sha256_myob-exo: 83a6ab3fedd0c604b6ad091afef7722fc28d77433e314c6a8ebd67c768e2a470
profile_sha256__Config: 9532c86848e7a4c8a18a0fe5ea1f238ff9b8b18b7b3142ba2f6ff033175ee49d
profile_sha256__Data: da5ae2e38ccb7f17e5302571be877962d12d8f4ba14c6c56d33905c9af139a1d
---

# Shared database knowledge

This catalogue is for Velox users and AI assistants working through a DB Con.
Velox reads the public profiles listed above and checks their fingerprints against
the selected connection's live schema. The database name is not an identifier.
Detection identifies a schema family; it does not establish an application version
or prove that copied tables are an original application database.

The built-in `_Config` and `_Data` identities are an exception to schema detection:
they default to the corresponding Velox-managed folders below. `default-linked`
identifies the configured role and explicitly sets `schema_verified: false`; it
does not prove the target's schema/version. A connection's display name cannot
establish a default identity. The same folders can also match normal SQL Server DB
Cons by their fingerprints. A missing managed profile never substitutes a different one.
If the target connection fails, a built-in default uses existing cached/bundled
knowledge without starting another GitHub fetch. Its selected role still does not
claim schema verification or connectivity.
Managed defaults inspect only their own profile, with role-scoped catalogue caches
under `Cache/Managed/_Config` and `Cache/Managed/_Data`. An unrelated missing or
unreachable profile does not prevent a managed default from loading its own intact
knowledge. Automatic detection for ordinary DB Cons still requires a complete
catalogue to rule out competing matches.

- [MYOB Exo](myob-exo/profile.md)
- [Velox configuration database (_Config)](_Config/profile.md)
- [VxData business database (_Data)](_Data/profile.md)

## Authoring and publication

Cam Hart owns this public knowledge set. Its authoritative Markdown is maintained
directly in `VeloxEDI/velox-ai-info/DBConKB`; it is not generated from `velox-kb`.
Do not add customer data, credentials or local
customisations here. Customer Markdown belongs on the DB Con in Designer.

The catalogue validator accepts only `classification: public` documents with
`knowledge_format: 1`. Removing a profile from `profiles` removes it from subsequent
detection after refresh. Run `node tools/validate-database-knowledge.mjs` before
publishing changes. After editing a profile, run that command with `--update-hashes`
and publish the updated catalogue together with the profile. Update the installer's
`Resource/DBConKB` bundled offline copy when releasing Velox.
The service refreshes cached files after one hour or when `refresh_shared` is true.
It reports `stale-cache` or `bundled` when online retrieval fails. Cached or bundled
knowledge may contain superseded rules and must be reviewed against current sources.

The catalogue pins each profile with `profile_sha256_<profile-id>`. Hashes use
UTF-8 text with an optional BOM removed and line endings normalised to LF. A profile
from a different revision is not used. Cache files are written atomically; profile
revisions are retained separately, and a new catalogue is cached only after every
referenced profile is available offline. An interrupted refresh therefore preserves
the previous complete snapshot. One transient network failure switches the rest
of that request to offline copies. For ordinary DB Cons, HTTP 404/410 is an explicit
missing-file result, not an offline fallback. The managed `_Config` and `_Data`
identities instead permit validated cached or bundled fallback for those responses.
If an upstream catalogue pins a missing profile at a different revision, the reader
falls back to the complete bundled catalogue/profile pair; it never combines an
upstream pin with unrelated bundled Markdown. A valid bundled pair can populate
the managed cache, writing its profile before its scoped catalogue. Invalid or
missing bundled content still fails closed, without substituting another profile.
`github-uncached` reports a usable download that could not
be cached; `github-incomplete` means the new catalogue was not cached as a complete snapshot.

## No matching profile

`unknown` means no profile matched the visible schema. The assistant uses the DB
Con's local Markdown and live schema discovery without guessing a database family.
No shared profile is created, selected or published automatically. Missing or
invalid files listed by the catalogue produce `incomplete`; an unavailable catalogue
produces `knowledge-unavailable`. Unsupported providers produce `unsupported-provider`.
If the target database cannot be opened, `database-unavailable` still returns saved
local Markdown. These outcomes do not erase or prevent saving local customisations.

The built-in `_Config` and `_Data` connections do not offer local Markdown editing.

## Profile format

The opening YAML front matter uses unquoted, single-line scalar values for the
machine keys. `profiles` and `required_columns` are comma-separated strings, not
YAML lists. The current format supports at most 16 profiles and 3 to 16 required
column fingerprints per profile, with each document limited to 128 KiB UTF-8.

Each profile declares `profile_id`, `provider` and `required_columns`. Profile IDs
contain lowercase letters, numbers and hyphens only, except the reserved managed
IDs `_Config` and `_Data`. Fingerprints use exact
`schema.table.column` identifiers without embedded dots or comma characters.
The current detector supports `provider: mssql`. Rules contain identifiers only;
they cannot provide executable SQL. All fingerprints must match. Multiple matches
are ambiguous and incomplete catalogue/metadata access prevents automatic selection.

`_Data/schema/` is a descriptive source-derived catalogue maintained by
`node tools/build-vxdata-schema-knowledge.mjs`; it reads the active SQLCMD includes
from a local `velox-data/1. Database` checkout and never executes SQL. Review those
generated declarations against the curated profile and live metadata. Rebuild this
catalogue after schema source changes, then validate the knowledge and refresh hashes.

Keep business meanings in the Markdown body, with explicit scope, version limits,
sources and unresolved questions. Follow links for further detail as needed.
Local Markdown supplements shared knowledge; explicit local overrides apply only
within their stated scope. Surface contradictions rather than silently resolving them.
