---
title: Type_Pallet_String
description: Provides the exact Pallet UOM-type text paired with Type_Pallet for Velox unit-of-measure classification.
sidebar_position: 522
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - uom-type
  - string-constant
---

```Delphi
Type_Pallet_String = 'Pallet'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetUomTypeNum(Type_Pallet_String); // 4
end;
```

### Usage

`Type_Pallet_String` provides the exact Pallet UOM-type text paired with Type_Pallet for Velox unit-of-measure classification.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Pallet` |
| Paired number | [`Type_Pallet`](./Type_Pallet.md) = `4` |
| Database domain | `Uom_Type.Num` / `Uom_Type.Description` |
| Referencing fields | `Uom.TypeNum`, `Product_Uom.UomTypeNum`, `Product_Price.UomTypeNum` |

### Additional Technical Info

`Type_Pallet_String` is the `String` partner for [`Type_Pallet`](./Type_Pallet.md). Its exact value is `Pallet`.

It classifies a unit-of-measure record; it does not define an actual UOM code, pack size, price, quantity, conversion factor or inventory amount.

The converter pair contains a distinct branch for this value and canonical text.

**Behaviour**

Text-to-number conversion is case-insensitive but non-trimming. Unsupported or padded text returns `Null`; number-to-text conversion returns `Null` for `Null` or an unsupported number.

Use this family only for UOM classification. It does not validate `Uom.Code`, `UomCode`, product pack data or price applicability.

**Edge cases and quirks**

- `Type_Quantity` and `Type_Unit` both equal `1`; `Type_Quantity_String` and `Type_Unit_String` both equal `Unit`. After evaluation they are indistinguishable.
- The duplicate value/text is intentional in native source, not a separate database row named Quantity.
- The String identifier is not a tag-map entry.
- Text conversion accepts case differences but not leading/trailing whitespace.
- A null `Uom.TypeNum` has database meaning (global UOM); none of these constants represents null/global.
- Velox Scripting retains no UOM-domain type after evaluation, so same-valued constants from other families are not interchangeable.

**Side effects**

Reading `Type_Pallet_String`, comparing it or using the fixed converters has no I/O or state-changing effect.

**Errors**

Converter misses return `Null`. Persisting a number outside the seeded/configured UOM type table can fail a foreign key.

**Remarks**

It does not load a UOM record or calculate quantities.

**Related entries**

- [`Type_Pallet`](./Type_Pallet.md) is the paired numeric identifier.
- [`GetUomTypeCode`](../../Functions/Velox/GetUomTypeCode.md) converts a supported type number to text.
- [`GetUomTypeNum`](../../Functions/Velox/GetUomTypeNum.md) converts recognised text to a type number.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use [Type_Pallet](Type_Pallet.md) for the numeric key and `Type_Pallet_String` for the text value. Match the field to `Uom_Type.Num` / `Uom_Type.Description`.

<small>Created 2026-07-15</small>
