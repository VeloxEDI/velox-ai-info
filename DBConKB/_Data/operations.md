---
title: VxData investigation and testing starting point
description: Read-only investigation recipes, event-side-effect checks and a handoff for later Velox configuration reviews.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
---

# Investigation and testing starting point

These are source-reviewed SQL Server read examples, not executed queries or
permission to change a database. Select the actual DB Con and explicit environment,
read its context and inspect live table metadata first. Use the SQL MCP row limit
and typed `:name` parameters. Never replace a bound parameter by string concatenation.

## Establish version and transaction grain

Read the VxData marker separately from core `VX_VERSION`:

```sql
SELECT [Type], Major, Minor, Version
FROM dbo.System_Version
ORDER BY [Type], Major, Minor
```

The SQL Server fresh-schema scripts seed 1.20. A managed release can apply 1.21 after that baseline. Read the live marker and confirm that the required columns and routines exist before using the examples. A query that needs one row per order should start at `Order_Hdr`. Join `Order_Line` only when line-level results are intended.

Locate a bounded set of order headers in explicit application/partner scope:

```sql
SELECT Num, Id, AppNum, PartnerNum, OrderNo, Status, StatusNum, CreatedDate
FROM dbo.Order_Hdr
WHERE AppNum = :app_num
  AND PartnerNum = :partner_num
  AND CreatedDate >= :from_date
ORDER BY CreatedDate, Num
```

Bind `app_num` and `partner_num` as integers, and `from_date` as a date/datetime in
the agreed server/integration time convention. This intentionally does not declare
which status is ready for a customer process.

## Avoid multiplying totals

Count lines per header before joining to event or issue rows:

```sql
SELECT H.Num, H.OrderNo, H.TranTotal, L.LineCount
FROM dbo.Order_Hdr H
LEFT JOIN (
  SELECT OrderHdrNum, COUNT(*) AS LineCount
  FROM dbo.Order_Line
  GROUP BY OrderHdrNum
) L ON L.OrderHdrNum = H.Num
WHERE H.AppNum = :app_num AND H.PartnerNum = :partner_num
ORDER BY H.Num
```

The result grain is one header. `LineCount` is null when no line group exists.
Do not sum `TranTotal` after a direct header-to-lines join without correcting grain.
For a large database, narrow the investigation further; a returned row limit does
not mean the inner aggregate scans only that many rows.

## Separate processing state from business state

```sql
SELECT Num, Code, Description FROM dbo.Status ORDER BY Num
```

```sql
SELECT Num, Description FROM dbo.Order_Status ORDER BY Num
```

Read both lookups; `Status` and `Order_Hdr.StatusNum` do not use the same meanings.
An unhandled-event inspection is a separate question:

```sql
SELECT EventNum, OrderHdrNum, EventTypeNum, Handled, EventDate, HandledDate
FROM dbo.Order_Event
WHERE OrderHdrNum = :order_num AND Handled = 0
ORDER BY EventDate, EventNum
```

Bind `order_num` as an integer. The event's existence does not establish that a
Flow is running, a trading partner received a message, or a retry is authorised.
Do not copy this parent-column name to other event families without checking them.

## Source-observed write effects to review before testing

- The event `INSTEAD OF INSERT` triggers use an existing unhandled parent/type row
  to suppress insertion. They do not deduplicate the incoming set as a universal
  exactly-once contract. Check inserted rows and the business outcome separately.
- `Party_Insert_Product_Qty` inserts zero quantity rows for new parties whose
  `TypeNum = 5` (location), crossed with existing products.
- `Product_Insert_Product_Qty` inserts zero quantity rows for new products crossed
  with existing location parties. Product/party deletion effects also depend on
  `Product_Qty` foreign-key cascading behaviour.
- `Issue_Contact_Emails` and the family issue-email views can return multiple
  recipient/party rows. Treat these as routing views, not unique business records.
- SQL helper/table-valued functions and views are not automatically permitted by
  the generic SQL MCP function/object allowlists. A profile does not bypass those
  controls; use supported base-table reads or the relevant product operation.

Source: `Trigger_Core.sql`, `View_Core.sql`, `Table_Product.sql` and the individual
transaction table scripts. Customer triggers and extensions can add further effects.

## Later configuration review checklist

For each approved integration, record the following before changing anything:

| Question | Evidence to collect |
|---|---|
| Which environment and databases? | Explicit Test/Production, configuration connection, data DB Con and file root. |
| What triggers processing? | Actual Flow, schedule/monitor/event query and enabled/runtime state. |
| Who owns each field/state? | Source system, Map/DB Definition, script and destination update. |
| What is the unit of work? | Header/line/event/issue keys, application/partner scope and transaction boundary. |
| What prevents duplicates? | Observed key/hash/revision checks and handling of retries or uncertain responses. |
| What indicates success? | Persisted data, core log, event handling and any external acknowledgement. |
| What is safe recovery? | Approved action, expected side effects, rollback limits and evidence before retry. |

Keep customer names, credentials, endpoint values and payloads out of public
profiles. Capture reusable implementation knowledge in PKB and tested field practice
in the consultant KB with its evidence level. Describe unimplemented intentions as
intentions, not current behaviour.

## Minimum manual verification after the Velox build

1. `_Config` returns `default-linked`, profile `_Config`; `_Data` returns
   `default-linked`, profile `_Data`, in both environments. These results must say
   `schema_verified: false` and must not offer local customisation editing.
2. A regular DB Con to VxData returns a metadata `matched` result, not a default
   role merely because its display name happens to be `_Data`.
3. A different database returns `unknown` and retains regular local Markdown.
4. An unreachable target does not claim schema verification. A built-in default
   can still return its managed role knowledge if the shared snapshot is available.
5. GitHub 404/410 for a managed catalogue/profile uses a valid cached or bundled
   snapshot. If the remote catalogue pins another revision, the complete bundled
   pair must be used and validated. Corrupt/missing bundles still fail closed and
   never substitute MYOB Exo or another profile. Ordinary DB Con 404 handling is unchanged.
6. An offline refresh uses an intact, explicitly identified snapshot; interrupted
   refresh never overwrites the previous complete catalogue with a partial one.
7. Ordinary local Markdown saves/reopens and survives export/import; Cancel does
   not save it; shared refresh does not overwrite it.

These checks are a handoff, not a claim they have run. Production data changes,
schema builds, upgrades and external sends require their own confirmed scope.

The core repository's `Tests/Check-DBConKnowledge.py` drives the actual stdio MCP
with both built-in identities and both environments, validates returned Markdown
hashes and source labels, then checks a warm cache request. It rejects an outdated
executable before starting it. It does not compile Velox, alter network settings or
edit configuration/business rows, although normal MCP logs and cache writes can occur.
