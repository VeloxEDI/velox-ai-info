---
title: Type_Unit_String
description: Provides the exact Unit UOM-type text paired with Type_Unit for Velox unit-of-measure classification.
sidebar_position: 554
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
Type_Unit_String = 'Unit'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetUomTypeNum(Type_Unit_String); // 1
end;
```

### Usage

`Type_Unit_String` provides the exact Unit UOM-type text paired with Type_Unit for Velox unit-of-measure classification.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Unit` |
| Paired number | [`Type_Unit`](./Type_Unit.md) = `1` |
| Database domain | `Uom_Type.Num` / `Uom_Type.Description` |
| Referencing fields | `Uom.TypeNum`, `Product_Uom.UomTypeNum`, `Product_Price.UomTypeNum` |

### Additional Technical Info

`Type_Unit_String` is the `String` partner for [`Type_Unit`](./Type_Unit.md). Its exact value is `Unit`.

It classifies a unit-of-measure record; it does not define an actual UOM code, pack size, price, quantity, conversion factor or inventory amount.

The text-to-number converter first matches the identical `Type_Quantity_String` value `Unit`, returning `Type_Quantity=1`; the later `Type_Unit_String` branch is unreachable. The reverse converter returns `Type_Unit_String`.

**Behaviour**

Text-to-number conversion is case-insensitive but non-trimming. Unsupported or padded text returns `Null`; number-to-text conversion returns `Null` for `Null` or an unsupported number.

`Type_Quantity` and `Type_Unit` both equal `1`; `Type_Quantity_String` and `Type_Unit_String` both equal `Unit`. After evaluation they are indistinguishable.

**Edge cases and quirks**

- `Type_Quantity` and `Type_Unit` both equal `1`; `Type_Quantity_String` and `Type_Unit_String` both equal `Unit`. After evaluation they are indistinguishable.
- The duplicate value/text is intentional in native source, not a separate database row named Quantity.
- The String identifier is not a tag-map entry.
- Text conversion accepts case differences but not leading/trailing whitespace.
- A null `Uom.TypeNum` has database meaning (global UOM); none of these constants represents null/global.
- Velox Scripting retains no UOM-domain type after evaluation, so same-valued constants from other families are not interchangeable.

**Side effects**

Reading `Type_Unit_String`, comparing it or using the fixed converters has no I/O or state-changing effect.

**Errors**

Converter misses return `Null`. Persisting a number outside the seeded/configured UOM type table can fail a foreign key.

**Remarks**

It does not load a UOM record or calculate quantities.

**Related entries**

- [`Type_Unit`](./Type_Unit.md) is the paired numeric identifier.
- [`GetUomTypeCode`](../../Functions/Velox/GetUomTypeCode.md) converts a supported type number to text.
- [`GetUomTypeNum`](../../Functions/Velox/GetUomTypeNum.md) converts recognised text to a type number.
- [`Type_Quantity`](./Type_Quantity.md) is numerically identical to `Type_Unit`.
- [`Type_Quantity_String`](./Type_Quantity_String.md) is the identical duplicate text.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use [Type_Unit](Type_Unit.md) for the numeric key and `Type_Unit_String` for the text value. Match the field to `Uom_Type.Num` / `Uom_Type.Description`.

<small>Created 2026-07-15</small>
