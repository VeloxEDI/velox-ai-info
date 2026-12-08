---
title: FieldByName
description: Returns a concrete client-dataset field by its physical dataset name and raises a database error when that name is absent.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, fieldbyname, physical-name]
---

```Delphi
function FieldByName(const FieldName: string): TvxField;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // FieldByName returns a client-dataset field by its physical dataset name and raises a database error when that name is absent.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.FieldByName('OrderNumber').AsString;
end;
```

### Usage

`FieldByName` returns a client-dataset field by its physical dataset name and raises a database error when that name is absent.

- Use [`FieldExists`](FieldExists.md) for optional schema.
- Use this required form when a missing configured field should fail the flow immediately.
- Never free the returned reference, and reacquire it after fields are rebuilt.

### Additional Technical Info

`FieldByName` performs a required lookup against the concrete client dataset's `TFields` collection.

The hidden base returns nil. Both visible descendants call `FQuery.Fields.FieldByName(FieldName)`, which performs the field-collection lookup and raises `EDatabaseError` when absent.

The default [`Fields`](../Properties/Fields.md) property first resolves an alias and then calls this method. Lookup is case-insensitive in the underlying field dictionary, but callers should preserve configured spelling for clarity.

### Additional AI Info

Use `View.FieldByName` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `FieldByName` on `TFields`. Use the receiver’s declaration to choose the call.

Use this required form when a missing configured field should fail the flow immediately.

<small>Created 2026-07-15</small>
