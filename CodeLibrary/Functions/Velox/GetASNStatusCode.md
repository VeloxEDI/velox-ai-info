---
title: "GetASNStatusCode"
description: "Converts a Velox ASN status number to its canonical code."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mapping
  - variant
  - asn-status
---

```Delphi
Function GetASNStatusCode(const aASNStatus : Variant) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetASNStatusCode(1); // 'Delivered'
end;
```

### Usage

`GetASNStatusCode` converts a Velox ASN status number to its canonical code.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aASNStatus` | `Variant`, `const` | Numeric ASN status value. Velox expects one of the listed integral values in a compatible `Variant`. |
| Result | `Variant` | Canonical code string in a `Variant`, or `Null` when the value is null or unrecognized. |

**Mapping**

| Number | Code |
|---:|---|
| `1` | `Delivered` |
| `2` | `Updated` |
| `3` | `Cancelled` |

### Additional Technical Info

`GetASNStatusCode` converts the numeric representation of a ASN status to the canonical code used by Velox. The mapping is hard-coded in product source, so it is deterministic and does not read customer configuration.

The implementation first evaluates `aASNStatus = Null`, then uses a `case` statement for the listed integral constants. A recognized value assigns the literal code; the `else` branch assigns `Null`.

**Behaviour and edge cases**

- With default loose `NullEqualityRule`, a `Null` input follows the explicit null branch and returns `Null`. That rule is process-global; changing it to strict or error semantics can alter or break the comparison before the `case` statement.
- The intended inputs are the integral values in the table. Numeric-looking strings, floating-point values, booleans and other coercible `Variant` types should not be used as substitutes even where Velox happens to convert them.
- Unknown values return `Null`; they do not raise a domain-specific "unknown ASN status" exception.
- Incompatible `Variant` values, such as arrays or interface values, can fail during comparison or ordinal conversion and propagate a conversion/operator exception.
- The numeric values belong to this mapping family. A number used by another Velox type or status is not semantically interchangeable.

**Related entries**

- [`GetASNStatusNum`](GetASNStatusNum.md) performs the reverse conversion.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `GetASNStatusCode`. With default loose `NullEqualityRule`, a `Null` input follows the explicit null branch and returns `Null`. That rule is process-global; changing it to strict or error semantics can alter or break the comparison before the `case` statement.

<small>Created 2026-07-15</small>
