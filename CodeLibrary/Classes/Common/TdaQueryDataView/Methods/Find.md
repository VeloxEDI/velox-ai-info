---
title: Find
description: Performs the same case-insensitive, cursor-moving client lookup as Locate using one string key value; it is not a separate non-moving search.
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, find, locate]
---

```Delphi
function Find(const KeyFields, KeyValues: string): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
  Number: string;
begin
  // Performs the same case-insensitive, cursor-moving client lookup as Locate using one string key value.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Number := '1001';
  Value := View.Find('OrderNumber', Number);
end;
```

### Usage

`Find` performs the same case-insensitive, cursor-moving client lookup as Locate using one string key value; it is not a separate non-moving search.

- Use one physical key field per call and expect cursor movement.
- Save a stable key/bookmark-equivalent if the original position must be restored.
- Do not treat case-insensitive comparison as trimming or partial matching.

### Additional Technical Info

`Find` is a Velox-named convenience wrapper; in both shipped DataView descendants it is semantically identical to [`Locate`](Locate.md).

The hidden base returns false. A match positions the dataset on the found record; failure returns false.

`Locate` supports semicolon-separated multiple key fields only when `KeyValues` is a matching Variant array.

### Additional AI Info

Use `View.Find` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `Find` on `TStringList`, `TvxClientDataSet`. Use the receiver’s declaration to choose the call.

Use one physical key field per call and expect cursor movement.

<small>Created 2026-07-15</small>
