---
title: AsCurrency
description: "AsCurrency reads or writes a field as Velox Currency while preserving only the precision and range supported by the field conversion path."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, currency, fixed-point, conversion]
---

```Delphi
property AsCurrency: Currency read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
begin
  // AsCurrency reads or writes a field as Velox Currency while preserving only the precision and range supported by the field conversion path.
  Data := DATA1;
  // Prepare a working dataset with UnitPrice, Quantity as fields.
  if not Data.Active then Exit;
  Value := Data.FieldByName('UnitPrice').AsCurrency *
    Data.FieldByName('Quantity').AsInteger;
end;
```

### Usage

`AsCurrency` reads or writes a field as Velox Currency while preserving only the precision and range supported by the field conversion path.

- Inspect [`DataType`](DataType.md) and the database column precision before monetary calculations.
- Avoid round-tripping high-scale BCD values through this property when more than four fractional digits matter.
- Enter edit/insert state before assignment and treat `Post` as a client-buffer operation unless the surrounding flow explicitly persists it.

### Additional Technical Info

`AsCurrency` requests the current field value as fixed-point `Currency` type or assigns such a value through the actual field descendant.

Base `TField.GetAsCurrency` returns `GetAsFloat`, and base `SetAsCurrency` calls `SetAsFloat`. Currency, BCD/FMTBcd and numeric descendants can override this path and impose their own precision, scale and range.

A null numeric field commonly reads zero through its concrete getter, so use [`IsNull`](IsNull.md) when null and monetary zero have different meanings. Writing follows the client dataset edit/validation/DSBase verification path and can round, reject overflow, or lose precision according to the destination field class.

### Additional AI Info

Bind `AsCurrency` to the `TField` instance used by the surrounding operation. Use [Currency](../../../../Types/DataTypes/Currency.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
