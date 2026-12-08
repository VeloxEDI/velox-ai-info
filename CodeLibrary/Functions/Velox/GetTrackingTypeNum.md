---
title: "GetTrackingTypeNum"
description: "Converts a Velox tracking type code to its canonical number."
sidebar_position: 53
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mapping
  - tracking-type
  - variant
---

```Delphi
Function GetTrackingTypeNum(const aTrackingTypeCode : string) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  IncomingCode: String;
begin
  // Use the code supplied on the incoming document.
  IncomingCode := 'CustomerTracking';
  Value := GetTrackingTypeNum(IncomingCode); // 1
end;
```

### Usage

`GetTrackingTypeNum` converts a Velox tracking type code to its canonical number.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aTrackingTypeCode` | `string`, `const` | tracking type code; matching is case-insensitive but otherwise exact. |
| Result | `Variant` | Mapped integer for a recognized value; otherwise `Null`. |

**Complete mapping**

| Number | Code |
|---:|---|
| `1` | `CustomerTracking` |
| `2` | `SupplierTracking` |

**Behaviour and edge cases**

- Matching is ordinal and case-insensitive for these ASCII codes, but the entire string must match.
- The function does not trim. Whitespace, punctuation changes, empty input and unknown text return `Null`.
- Numeric text is not parsed. Test [`VarIsNull`](../Variant/VarIsNull.md) before assigning to a non-nullable numeric target.
- Reused labels or numbers in another Velox status/type family are not semantically interchangeable. Use the function matching the field.

### Additional Technical Info

`GetTrackingTypeNum` converts a tracking type code to its corresponding Velox number. The complete map is compiled into product source and is not read from customer configuration.

The source compares the input with each literal through `SameText`, in table order. A recognized branch returns its fixed counterpart; the fallback returns `Null`.

**Related entries**

- [`GetTrackingTypeCode`](GetTrackingTypeCode.md) performs the reverse conversion.

### Additional AI Info

Map the returned numeric key only after checking for Null. Keep an unknown value distinct from a valid zero or an empty display string. Use a source field that represents the tracking type.

<small>Created 2026-07-15</small>
