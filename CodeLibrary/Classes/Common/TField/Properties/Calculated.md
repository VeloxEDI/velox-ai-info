---
title: Calculated
description: Reports whether a field has calculated kind and can switch between calculated and ordinary data kind only while the owning dataset is inactive.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, calculated, fieldkind, dataset-schema]
---

```Delphi
property Calculated: Boolean read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  // Reports whether a field has calculated kind and can switch between calculated and ordinary data kind only while the owning dataset is inactive.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Value := Data.FieldByName(Name).Calculated;
end;
```

### Usage

Reports whether a field has calculated kind and can switch between calculated and ordinary data kind only while the owning dataset is inactive.

- Treat this primarily as schema inspection in Velox scripts; configure persistent field kinds before opening a dataset.
- Do not set it to `False` as a generic way to make calculated or lookup fields writable.
- A true value does not prove a calculation handler exists or that the current calculated value is fresh.

### Additional Technical Info

`Calculated` is a Boolean view over `TField.FieldKind`; it is true only for `fkCalculated`.

Assigning `True` sets `FieldKind` to `fkCalculated`. Assigning `False` changes the kind to `fkData` only when it is currently calculated; it does not convert lookup, aggregate or internal-calculated fields.

The property changes field metadata, not the current value. A calculated field is commonly outside stored field kinds, so base [`Clear`](../Methods/Clear.md) can be a no-op and state-value members can return `Null` rather than a stored record value.

### Additional AI Info

Bind `Calculated` to the `TField` instance used by the surrounding operation. Use [Boolean](../../../../Types/DataTypes/Boolean.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
