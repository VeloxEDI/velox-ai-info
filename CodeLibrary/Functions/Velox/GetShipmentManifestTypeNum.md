---
title: "GetShipmentManifestTypeNum"
description: "Converts a Velox shipment-manifest type code to its canonical number."
sidebar_position: 44
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mapping
  - shipment-manifest-type
  - variant
---

```Delphi
Function GetShipmentManifestTypeNum(const aShipmentTypeCode : string) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  IncomingCode: String;
begin
  // Use the code supplied on the incoming document.
  IncomingCode := 'CustomerShipment';
  Value := GetShipmentManifestTypeNum(IncomingCode); // 1
end;
```

### Usage

`GetShipmentManifestTypeNum` converts a Velox shipment-manifest type code to its canonical number.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aShipmentTypeCode` | `string`, `const` | shipment-manifest type code; matching is case-insensitive but otherwise exact. |
| Result | `Variant` | Mapped integer for a recognized value; otherwise `Null`. |

**Complete mapping**

| Number | Code |
|---:|---|
| `1` | `CustomerShipment` |
| `2` | `SupplierShipment` |

**Behaviour and edge cases**

- Matching is ordinal and case-insensitive for these ASCII codes, but the entire string must match.
- The function does not trim. Whitespace, punctuation changes, empty input and unknown text return `Null`.
- Numeric text is not parsed. Test [`VarIsNull`](../Variant/VarIsNull.md) before assigning to a non-nullable numeric target.
- Reused labels or numbers in another Velox status/type family are not semantically interchangeable. Use the function matching the field.

### Additional Technical Info

`GetShipmentManifestTypeNum` converts a shipment-manifest type code to its corresponding Velox number. The complete map is compiled into product source and is not read from customer configuration.

The source compares the input with each literal through `SameText`, in table order. A recognized branch returns its fixed counterpart; the fallback returns `Null`.

**Related entries**

- [`GetShipmentManifestTypeCode`](GetShipmentManifestTypeCode.md) performs the reverse conversion.

### Additional AI Info

Map the returned numeric key only after checking for Null. Keep an unknown value distinct from a valid zero or an empty display string. Use a source field that represents the shipment manifest type.

<small>Created 2026-07-15</small>
