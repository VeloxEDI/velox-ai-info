---
title: "GetPODTypeNum"
description: "Converts a Velox POD type code to its canonical number."
sidebar_position: 39
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mapping
  - pod-type
  - variant
---

```Delphi
Function GetPODTypeNum(const aPODTypeCode : string) : Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  IncomingCode: String;
begin
  // Use the code supplied on the incoming document.
  IncomingCode := 'CustomerPOD';
  Value := GetPODTypeNum(IncomingCode); // 1
end;
```

### Usage

`GetPODTypeNum` converts a Velox POD type code to its canonical number.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `aPODTypeCode` | `string`, `const` | POD type code. Comparison is case-insensitive but otherwise exact. |
| Result | `Variant` | Mapped integer in a `Variant`, or `Null` for an unrecognized code. |

**Complete mapping**

| Number | Code |
|---:|---|
| `1` | `CustomerPOD` |
| `2` | `SupplierPOD` |

**Behaviour and edge cases**

- Matching is ordinal and case-insensitive for these ASCII identifiers; letter case may vary.
- The function compares the whole input and does not trim. Leading/trailing whitespace, punctuation changes and inserted spaces prevent a match.
- Empty and unknown text return `Null`; numeric text is not parsed.
- Test [`VarIsNull`](../Variant/VarIsNull.md) before assigning the result to a non-nullable numeric destination.
- Identical numbers or labels used by another status/type family do not make the domains interchangeable. Use the function for the field's actual semantic family.

### Additional Technical Info

`GetPODTypeNum` converts a POD type code to the corresponding Velox number. Its complete mapping is compiled into the product and is not read from customer configuration.

The source compares the input with each literal using `SameText`, in table order. The first match returns its integer constant; the final `else` returns `Null`.

**Related entries**

- [`GetPODTypeCode`](GetPODTypeCode.md) performs the reverse conversion.

### Additional AI Info

Map the returned numeric key only after checking for Null. Keep an unknown value distinct from a valid zero or an empty display string. Use a source field that represents the podtype.

<small>Created 2026-07-15</small>
