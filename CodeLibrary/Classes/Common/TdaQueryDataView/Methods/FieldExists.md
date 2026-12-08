---
title: FieldExists
description: Tests whether the concrete client dataset contains a physical field name without raising for an ordinary miss.
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, fieldexists, schema]
---

```Delphi
function FieldExists(const aFieldName: string): Boolean;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // FieldExists tests whether the client dataset contains a physical field name without raising for an ordinary miss.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.FieldExists('OptionalNote');
end;
```

### Usage

`FieldExists` tests whether the client dataset contains a physical field name without raising for an ordinary miss.

- Use for genuinely optional/versioned schema, then access the field once.
- Treat required configuration fields as errors instead of silently skipping them.
- Do not use this as value validation; inspect the returned field and `IsNull` separately.

### Additional Technical Info

`FieldExists` is the non-raising physical-name probe for a concrete query DataView.

The hidden base returns false. `FindField` searches ordinary and aggregate fields and returns nil for an absent name. It does not resolve DataPipeline aliases; use the same physical naming rules as [`FieldByName`](FieldByName.md).

A true result says only that a field object exists; it does not prove a value is non-null, writable, or mapped to a database column.

### Additional AI Info

Use `View.FieldExists` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md).

Treat required configuration fields as errors instead of silently skipping them.

<small>Created 2026-07-15</small>
