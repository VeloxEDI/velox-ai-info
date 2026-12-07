---
title: "MaxIntValue"
description: "Returns the largest Integer in a non-empty open-array argument."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - numeric
  - maximum
  - arrays
---

```Delphi
function MaxIntValue(const aValues: array of Integer): Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := MaxIntValue([4, -2, 9, 9]); // 9
end;
```

### Usage

`MaxIntValue` returns the largest Integer in a non-empty open-array argument.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aValues` | open array of `Integer`, `const` | One or more 32-bit signed values. Inline open-array syntax such as `[A, B, C]` is supported. |

**Returns**

The greatest element. Duplicate maxima do not change the result and no index is returned.

### Additional Technical Info

`MaxIntValue` returns the largest actual value in a non-empty open array of 32-bit Integers. It does not return the maximum representable Integer type constant; use [`High`](High.md) for a type/storage boundary.

**Edge cases and errors**

- An empty array is invalid. Never pass an empty array.
- A single element returns itself.
- Values remain exact 32-bit Integers; there is no floating conversion or locale behavior.
- Evaluation/conversion of inline array element expressions occurs before the helper runs and can raise independently.

**Related entries**

- [`MinIntValue`](MinIntValue.md) returns the smallest array element.
- [`High`](High.md) returns an index or type maximum rather than an array value maximum.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `MaxIntValue`. An empty array is invalid. Never pass an empty array.

<small>Created 2026-07-15</small>
