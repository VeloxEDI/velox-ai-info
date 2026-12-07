---
title: Type_Pallet
description: Identifies the Pallet UOM classification as Uom_Type.Num value 4 for Velox scripts and product metadata.
sidebar_position: 521
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - uom-type
  - constant
---

```Delphi
Type_Pallet = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetUomTypeCode(Type_Pallet); // 'Pallet'
end;
```

### Usage

`Type_Pallet` identifies the Pallet UOM classification as Uom_Type.Num value 4 for Velox scripts and product metadata.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `4` |
| Paired text | [`Type_Pallet_String`](./Type_Pallet_String.md) = `Pallet` |
| Database domain | `Uom_Type.Num` / `Uom_Type.Description` |
| Referencing fields | `Uom.TypeNum`, `Product_Uom.UomTypeNum`, `Product_Price.UomTypeNum` |

### Additional Technical Info

`Type_Pallet` is the `LongInt` identifier for the **Pallet** UOM classification. Its fixed value is `4`, paired with [`Type_Pallet_String`](./Type_Pallet_String.md).

It classifies a unit-of-measure record; it does not define an actual UOM code, pack size, price, quantity, conversion factor or inventory amount.

Velox declares and registers fixed value `4`.

The converter pair contains a distinct branch for this value and canonical text.

**Behaviour**

Text-to-number conversion is case-insensitive but non-trimming. Unsupported or padded text returns `Null`; number-to-text conversion returns `Null` for `Null` or an unsupported number.

Use this family only for UOM classification. It does not validate `Uom.Code`, `UomCode`, product pack data or price applicability.

**Edge cases and quirks**

- `Type_Quantity` and `Type_Unit` both equal `1`; `Type_Quantity_String` and `Type_Unit_String` both equal `Unit`. After evaluation they are indistinguishable.
- The duplicate value/text is intentional in native source, not a separate database row named Quantity.
- The tag expansion produces the number `4`, not the text `Pallet`.
- Text conversion accepts case differences but not leading/trailing whitespace.
- A null `Uom.TypeNum` has database meaning (global UOM); none of these constants represents null/global.
- Velox Scripting retains no UOM-domain type after evaluation, so same-valued constants from other families are not interchangeable.

**Side effects**

Reading `Type_Pallet`, comparing it, expanding its tag or using the fixed converters has no I/O or state-changing effect.

**Errors**

Converter misses return `Null`. Persisting a number outside the seeded/configured UOM type table can fail a foreign key.

**Remarks**

It does not load a UOM record or calculate quantities.

**Related entries**

- [`Type_Pallet_String`](./Type_Pallet_String.md) is the paired canonical text.
- [`GetUomTypeCode`](../../Functions/Velox/GetUomTypeCode.md) converts a supported type number to text.
- [`GetUomTypeNum`](../../Functions/Velox/GetUomTypeNum.md) converts recognised text to a type number.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use `Type_Pallet` for the numeric key and [Type_Pallet_String](Type_Pallet_String.md) for the text value. Match the field to `Uom_Type.Num` / `Uom_Type.Description`.

<small>Created 2026-07-15</small>
