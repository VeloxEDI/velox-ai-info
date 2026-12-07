---
title: Temperature_Ambient_String
description: Provides the exact Ambient temperature-category text paired with Temperature_Ambient for Velox product and transaction metadata.
sidebar_position: 472
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - temperature
  - string-constant
---

```Delphi
Temperature_Ambient_String = 'Ambient'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Temperature_Ambient_String; // 'Ambient'
end;
```

### Usage

`Temperature_Ambient_String` provides the exact Ambient temperature-category text paired with Temperature_Ambient for Velox product and transaction metadata.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Text value | `Ambient` |
| Paired number | [`Temperature_Ambient`](./Temperature_Ambient.md) = `1` |
| Database domain | `Temperature.Num` / `Temperature.Description` |
| Fresh-build DefaultTemp | `20` (measurement unit not declared by the reviewed source/schema) |

### Additional Technical Info

`Temperature_Ambient_String` is the `String` name for the **Ambient** temperature category. Its exact value is `Ambient`, paired with [`Temperature_Ambient`](./Temperature_Ambient.md) value `1`.

The constant identifies a category only. It does not read or set a measured temperature, apply refrigeration rules, select a product, validate a shipment or convert measurement units.

No temperature text/number converter is registered, and the String name is not in the Velox tag map.

**Behaviour**

Use the numeric identifier where a `TemperatureNum` key is expected and the text only where a category name is expected. There is no automatic conversion between the two exposed by this family.

`DefaultTemp` is database reference data, not the constant's runtime value. Reading the constant does not retrieve that field or a record-specific `TemperatureValue`.

**Edge cases and quirks**

- The measurement unit for `DefaultTemp` and `TemperatureValue` is not declared in the reviewed Pascal or SQL definitions. Confirm the deployment's data contract before calculations or threshold comparisons.
- String matching/conversion is caller-owned because no temperature converter is registered.
- The String identifier is not a tag-map entry.
- `Product.TemperatureNum` is not constrained by a foreign key in the reviewed fresh-build Product script, unlike Booking, PreAdvice and Shipment header fields.
- Velox Scripting retains no temperature-domain type information after evaluation, and values 1-3 overlap many unrelated constant families.

**Side effects**

Reading `Temperature_Ambient_String`, comparing it has no I/O or state-changing effect. The caller owns database lookup, assignment and temperature control.

**Errors**

A receiving database field can reject a non-existent key, and caller-written unit conversion or text mapping can fail independently.

**Remarks**

It returns fixed category metadata only and does not test refrigeration or live measurements.

**Related entries**

- [`Temperature_Ambient`](./Temperature_Ambient.md) is the paired numeric identifier.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [Temperature_Ambient](Temperature_Ambient.md) for the numeric key and `Temperature_Ambient_String` for the text value. Match the field to `Temperature.Num` / `Temperature.Description`.

<small>Created 2026-07-15</small>
