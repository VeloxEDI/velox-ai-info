---
title: "GetTrackingStatusNum"
description: "Converts a Velox tracking status code to its canonical number."
sidebar_position: 51
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mapping
  - tracking-status
  - variant
---

```Delphi
Function GetTrackingStatusNum(const aTrackingStatusCode : string) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  IncomingCode: String;
begin
  // Use the code supplied on the incoming document.
  IncomingCode := 'Delivered';
  Value := GetTrackingStatusNum(IncomingCode); // 1
end;
```

### Usage

`GetTrackingStatusNum` converts a Velox tracking status code to its canonical number.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aTrackingStatusCode` | `string`, `const` | tracking status code; matching is case-insensitive but otherwise exact. |
| Result | `Variant` | Mapped integer for a recognized value; otherwise `Null`. |

**Complete mapping**

| Number | Code |
|---:|---|
| `1` | `Delivered` |
| `2` | `Updated` |
| `3` | `Cancelled` |

**Behaviour and edge cases**

- Matching is ordinal and case-insensitive for these ASCII codes, but the entire string must match.
- The function does not trim. Whitespace, punctuation changes, empty input and unknown text return `Null`.
- Numeric text is not parsed. Test [`VarIsNull`](../Variant/VarIsNull.md) before assigning to a non-nullable numeric target.
- Reused labels or numbers in another Velox status/type family are not semantically interchangeable. Use the function matching the field.

### Additional Technical Info

`GetTrackingStatusNum` converts a tracking status code to its corresponding Velox number. The complete map is compiled into product source and is not read from customer configuration.

The source compares the input with each literal through `SameText`, in table order. A recognized branch returns its fixed counterpart; the fallback returns `Null`.

**Related entries**

- [`GetTrackingStatusCode`](GetTrackingStatusCode.md) performs the reverse conversion.

### Additional AI Info

Map the returned numeric key only after checking for Null. Keep an unknown value distinct from a valid zero or an empty display string. Use a source field that represents the tracking status.

<small>Created 2026-07-15</small>
