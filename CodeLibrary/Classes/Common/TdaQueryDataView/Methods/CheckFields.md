---
title: CheckFields
description: Concatenates selected physical field values from a comma-tokenized name list as a change hint, retaining the collision and null-loss limits of CheckAll.
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, query-dataview, field-list, change-detection]
---

```Delphi
function CheckFields(aFieldNames: string): string;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  View: TdaSQLQueryDataView;
begin
  // Concatenates selected physical field values from a comma-tokenized name list as a change hint, retaining the collision and null-loss limits of CheckAll.
  // Run in a Map event where Dataview is a database-backed view.
  View := Dataview;
  if View = nil then Exit;
  Value := View.CheckFields('Address1,Address2,PostCode');
end;
```

### Usage

`CheckFields` concatenates selected physical field values from a comma-tokenized name list as a change hint, retaining the collision and null-loss limits of CheckAll.

- Supply an explicit stable field order and physical names.
- Use a canonical framed serialisation for durable hashes, deduplication keys or security decisions.
- Validate the list at configuration time with [`FieldExists`](FieldExists.md).

### Additional Technical Info

`CheckFields` is the selected-field counterpart to [`CheckAll`](CheckAll.md). Its result is suitable only as an input to tolerant change detection, not as a canonical composite key.

The method reuses the view's cached `TvxStringAppend`, resets it, tokenizes `aFieldNames` with Velox `StringToToken` using comma as the separator, then appends `FieldByName(token).AsString` in supplied token order. The temporary `TStringList` is freed in `finally`, and the partially built data is assigned to the local result even if field lookup/conversion raises; the exception still propagates so the caller does not receive that partial value normally.

Composite collisions and null/empty collapse remain. This method uses physical dataset names through `FieldByName`, not the DataPipeline aliases accepted by the default [`Fields`](../Properties/Fields.md) property.

### Additional AI Info

Use `View.CheckFields` with the `TdaQueryDataView` receiver illustrated here. The example obtains `View` from [Dataview](../../../../Variables/Data/Dataview.md). The Code Library also has `CheckFields` on `TvxClientDataSet`. Use the receiver’s declaration to choose the call.

<small>Created 2026-07-15</small>
