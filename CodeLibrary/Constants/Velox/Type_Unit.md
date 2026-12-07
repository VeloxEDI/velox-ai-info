---
title: Type_Unit
description: Identifies the Unit UOM classification as Uom_Type.Num value 1 for Velox scripts and product metadata.
sidebar_position: 553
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
Type_Unit = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetUomTypeCode(Type_Unit); // 'Unit'
end;
```

### Usage

`Type_Unit` identifies the Unit UOM classification as Uom_Type.Num value 1 for Velox scripts and product metadata.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `1` |
| Paired text | [`Type_Unit_String`](./Type_Unit_String.md) = `Unit` |
| Database domain | `Uom_Type.Num` / `Uom_Type.Description` |
| Referencing fields | `Uom.TypeNum`, `Product_Uom.UomTypeNum`, `Product_Price.UomTypeNum` |

### Additional Technical Info

`Type_Unit` is the `LongInt` identifier for the **Unit** UOM classification. Its fixed value is `1`, paired with [`Type_Unit_String`](./Type_Unit_String.md).

It classifies a unit-of-measure record; it does not define an actual UOM code, pack size, price, quantity, conversion factor or inventory amount.

Velox declares and registers fixed value `1`.

The text-to-number converter first matches the identical `Type_Quantity_String` value `Unit`, returning `Type_Quantity=1`; the later `Type_Unit_String` branch is unreachable. The reverse converter returns `Type_Unit_String`.

**Behaviour**

Text-to-number conversion is case-insensitive but non-trimming. Unsupported or padded text returns `Null`; number-to-text conversion returns `Null` for `Null` or an unsupported number.

`Type_Quantity` and `Type_Unit` both equal `1`; `Type_Quantity_String` and `Type_Unit_String` both equal `Unit`. After evaluation they are indistinguishable.

**Edge cases and quirks**

- `Type_Quantity` and `Type_Unit` both equal `1`; `Type_Quantity_String` and `Type_Unit_String` both equal `Unit`. After evaluation they are indistinguishable.
- The duplicate value/text is intentional in native source, not a separate database row named Quantity.
- The tag expansion produces the number `1`, not the text `Unit`.
- Text conversion accepts case differences but not leading/trailing whitespace.
- A null `Uom.TypeNum` has database meaning (global UOM); none of these constants represents null/global.
- Velox Scripting retains no UOM-domain type after evaluation, so same-valued constants from other families are not interchangeable.

**Side effects**

Reading `Type_Unit`, comparing it, expanding its tag or using the fixed converters has no I/O or state-changing effect.

**Errors**

Converter misses return `Null`. Persisting a number outside the seeded/configured UOM type table can fail a foreign key.

**Remarks**

It does not load a UOM record or calculate quantities.

**Related entries**

- [`Type_Unit_String`](./Type_Unit_String.md) is the paired canonical text.
- [`GetUomTypeCode`](../../Functions/Velox/GetUomTypeCode.md) converts a supported type number to text.
- [`GetUomTypeNum`](../../Functions/Velox/GetUomTypeNum.md) converts recognised text to a type number.
- [`Type_Quantity`](./Type_Quantity.md) is the numerically identical duplicate name.
- [`Type_Quantity_String`](./Type_Quantity_String.md) is its identical `Unit` text.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use `Type_Unit` for the numeric key and [Type_Unit_String](Type_Unit_String.md) for the text value. Match the field to `Uom_Type.Num` / `Uom_Type.Description`.

<small>Created 2026-07-15</small>
