---
title: FieldByIndex
description: Returns the zero-based field-list entry from the concrete client dataset; ordering is metadata-dependent and an invalid index raises.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, field, index]
---

```Delphi
function FieldByIndex(const FieldIndex: Integer): TvxField;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaCDSQueryDataView;
begin
  // FieldByIndex returns the zero-based field-list entry from the client dataset; ordering is metadata-dependent and an invalid index raises.
  // Run in a Map event where Dataview is a file-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.FieldByIndex(0).AsString;
end;
```

### Usage

`FieldByIndex` returns the zero-based field-list entry from the client dataset; ordering is metadata-dependent and an invalid index raises.

- Prefer [`FieldByName`](FieldByName.md) for stable mapping logic.
- Use index access only when the exact DataView field order is part of the governed configuration.
- Do not retain the reference after the dataset closes/recreates its fields.

### Additional Technical Info

`FieldByIndex` returns one `TField` object from the concrete view's client dataset. Velox Scripting exposes the return as `TvxField`, an API overlay over the actual native field descendant.

The hidden base returns nil. The index is zero-based collection order. field list checks the range and raises for negative or `>= FieldCount`; the method does not return nil for an invalid index.

Field order is configured/generated metadata and can be changed through `TField.Index`; it is not a stable database ordinal. The returned object remains owned by the dataset and must not be freed.

### Additional AI Info

Use `View.FieldByIndex` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `FieldByIndex` on `TvxClientDataSet`. Use the receiver’s declaration to choose the call.

Use index access only when the exact DataView field order is part of the governed configuration.

<small>Created 2026-07-15</small>
