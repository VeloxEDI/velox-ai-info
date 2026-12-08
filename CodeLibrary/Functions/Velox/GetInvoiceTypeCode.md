---
title: "GetInvoiceTypeCode"
description: "Converts a Velox invoice type number to its canonical code."
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mapping
  - variant
  - invoice-type
---

```Delphi
Function GetInvoiceTypeCode(const aInvoiceType : Variant) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetInvoiceTypeCode(1); // 'CustomerInvoice'
end;
```

### Usage

`GetInvoiceTypeCode` converts a Velox invoice type number to its canonical code.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aInvoiceType` | `Variant`, `const` | Numeric invoice type value. Velox expects one of the listed integral values in a compatible `Variant`. |
| Result | `Variant` | Canonical code string in a `Variant`, or `Null` when the value is null or unrecognized. |

**Mapping**

| Number | Code |
|---:|---|
| `1` | `CustomerInvoice` |
| `2` | `CustomerCredit` |
| `3` | `SupplierInvoice` |
| `4` | `SupplierCredit` |

### Additional Technical Info

`GetInvoiceTypeCode` converts the numeric representation of a invoice type to the canonical code used by Velox. The mapping is hard-coded in product source, so it is deterministic and does not read customer configuration.

The implementation first evaluates `aInvoiceType = Null`, then uses a `case` statement for the listed integral constants. A recognized value assigns the literal code; the `else` branch assigns `Null`.

**Behaviour and edge cases**

- With default loose `NullEqualityRule`, a `Null` input follows the explicit null branch and returns `Null`. That rule is process-global; changing it to strict or error semantics can alter or break the comparison before the `case` statement.
- The intended inputs are the integral values in the table. Numeric-looking strings, floating-point values, booleans and other coercible `Variant` types should not be used as substitutes even where Velox happens to convert them.
- Unknown values return `Null`; they do not raise a domain-specific "unknown invoice type" exception.
- Incompatible `Variant` values, such as arrays or interface values, can fail during comparison or ordinal conversion and propagate a conversion/operator exception.
- The numeric values belong to this mapping family. A number used by another Velox type or status is not semantically interchangeable.

**Related entries**

- [`GetInvoiceTypeNum`](GetInvoiceTypeNum.md) performs the reverse conversion.

### Additional AI Info

Map the returned text code only after checking for Null. Keep an unknown value distinct from a valid zero or an empty display string. Use a source field that represents the invoice type.

<small>Created 2026-07-15</small>
