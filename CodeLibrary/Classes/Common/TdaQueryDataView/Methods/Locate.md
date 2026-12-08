---
title: Locate
description: Searches the materialized client dataset case-insensitively for one string key and moves the cursor to the first matching record.
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, locate, case-insensitive]
---

```Delphi
function Locate(const KeyFields, KeyValues: string): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
  Code: string;
begin
  // Locate searches the materialized client dataset case-insensitively for one string key and moves the cursor to the first matching record.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Code := 'ORD';
  Value := View.Locate('CustomerCode', Code);
end;
```

### Usage

`Locate` searches the materialized client dataset case-insensitively for one string key and moves the cursor to the first matching record.

- Use one physical field name and expect cursor movement.
- Preserve a stable key if the caller needs to restore its original record.
- Case-insensitive does not mean trimmed, normalised or partial.

### Additional Technical Info

`Locate` searches the current client result, not the source database.

The hidden base returns false. A match returns true and positions the cursor on the matching record; failure returns false. The client dataset may use an index or scan depending on its current indexes and fields.

It can resolve pending edit state through cursor movement, and it respects the current client data/filter/range rather than fetching absent rows.

### Additional AI Info

Use `View.Locate` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Use one physical field name and expect cursor movement.

<small>Created 2026-07-15</small>
