---
title: "GetInvoiceTypeNum"
description: "Converts a Velox invoice type code to its canonical number."
sidebar_position: 18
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
Function GetInvoiceTypeNum(const aInvoiceTypeCode : string) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  IncomingCode: String;
begin
  // Use the code supplied on the incoming document.
  IncomingCode := 'CustomerInvoice';
  Value := GetInvoiceTypeNum(IncomingCode); // 1
end;
```

### Usage

`GetInvoiceTypeNum` converts a Velox invoice type code to its canonical number.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aInvoiceTypeCode` | `string`, `const` | Invoice type code. Comparison is case-insensitive but otherwise exact. |
| Result | `Variant` | Mapped integer in a `Variant`, or `Null` when the code is unrecognized. |

**Mapping**

| Number | Code |
|---:|---|
| `1` | `CustomerInvoice` |
| `2` | `CustomerCredit` |
| `3` | `SupplierInvoice` |
| `4` | `SupplierCredit` |

**Behaviour and edge cases**

- Comparison is ordinal and case-insensitive. For these ASCII identifiers, letter case is ignored: for example, `customerinvoice` matches `CustomerInvoice`.
- `SameText` compares the entire string and this function performs no trimming. Leading or trailing whitespace, punctuation changes and embedded whitespace prevent a match.
- Empty text and unknown codes return `Null`. Numeric text is not parsed as the corresponding number.
- The result is a numeric `Variant`, not text. Test [`VarIsNull`](../Variant/VarIsNull.md) before assigning an unrecognized result to a non-nullable numeric destination.
- Only the documented names are accepted; changing database labels or configuration cannot add aliases.

### Additional Technical Info

`GetInvoiceTypeNum` converts a invoice type code to the corresponding numeric value used by Velox. The mapping is hard-coded in product source, so it is deterministic and does not read customer configuration.

The implementation tests the input against each literal code with `SameText`, in the order shown. The first match assigns the corresponding integer; if none match, the function assigns `Null`.

**Related entries**

- [`GetInvoiceTypeCode`](GetInvoiceTypeCode.md) performs the reverse conversion.

### Additional AI Info

Map the returned numeric key only after checking for Null. Keep an unknown value distinct from a valid zero or an empty display string. Use a source field that represents the invoice type.

<small>Created 2026-07-15</small>
