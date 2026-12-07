---
title: Temperature_Frozen
description: Identifies the Frozen temperature category as Temperature.Num value 3, whose fresh-build default value is -18.
sidebar_position: 475
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - temperature
  - constant
---

```Delphi
Temperature_Frozen = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Temperature_Frozen; // 3
end;
```

### Usage

`Temperature_Frozen` identifies the Frozen temperature category as Temperature.Num value 3, whose fresh-build default value is -18.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `3` |
| Paired text | [`Temperature_Frozen_String`](./Temperature_Frozen_String.md) = `Frozen` |
| Database domain | `Temperature.Num` / `Temperature.Description` |
| Fresh-build DefaultTemp | `-18` (measurement unit not declared by the reviewed source/schema) |

### Additional Technical Info

`Temperature_Frozen` is the `LongInt` identifier for the **Frozen** temperature category. Its fixed value is `3`, paired with [`Temperature_Frozen_String`](./Temperature_Frozen_String.md).

The constant identifies a category only. It does not read or set a measured temperature, apply refrigeration rules, select a product, validate a shipment or convert measurement units.

Velox declares and registers the fixed `LongInt` value `3`. No temperature text/number converter is registered.

**Behaviour**

Use the numeric identifier where a `TemperatureNum` key is expected and the text only where a category name is expected. There is no automatic conversion between the two exposed by this family.

`DefaultTemp` is database reference data, not the constant's runtime value. Reading the constant does not retrieve that field or a record-specific `TemperatureValue`.

**Edge cases and quirks**

- The measurement unit for `DefaultTemp` and `TemperatureValue` is not declared in the reviewed Pascal or SQL definitions. Confirm the deployment's data contract before calculations or threshold comparisons.
- String matching/conversion is caller-owned because no temperature converter is registered.
- The tag expansion produces the number `3`, not the text `Frozen` or the default temperature `-18`.
- `Product.TemperatureNum` is not constrained by a foreign key in the reviewed fresh-build Product script, unlike Booking, PreAdvice and Shipment header fields.
- Velox Scripting retains no temperature-domain type information after evaluation, and values 1-3 overlap many unrelated constant families.

**Side effects**

Reading `Temperature_Frozen`, comparing it, or expanding its tag has no I/O or state-changing effect. The caller owns database lookup, assignment and temperature control.

**Errors**

A receiving database field can reject a non-existent key, and caller-written unit conversion or text mapping can fail independently.

**Remarks**

It returns fixed category metadata only and does not test refrigeration or live measurements.

**Related entries**

- [`Temperature_Frozen_String`](./Temperature_Frozen_String.md) is the paired category text.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use `Temperature_Frozen` for the numeric key and [Temperature_Frozen_String](Temperature_Frozen_String.md) for the text value. Match the field to `Temperature.Num` / `Temperature.Description`.

<small>Created 2026-07-15</small>
