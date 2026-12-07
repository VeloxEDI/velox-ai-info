---
title: "MinIntValue"
description: "Returns the smallest Integer in a non-empty open-array argument."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - numeric
  - minimum
  - arrays
---

```Delphi
function MinIntValue(const aValues: array of Integer): Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := MinIntValue([4, -2, 9, -2]); // -2
end;
```

### Usage

`MinIntValue` returns the smallest Integer in a non-empty open-array argument.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `aValues` | open array of `Integer`, `const` | One or more 32-bit signed values. Inline open-array syntax such as `[A, B, C]` is supported. |

**Returns**

The least element. Duplicate minima do not change the result and no index is returned.

### Additional Technical Info

`MinIntValue` returns the smallest actual value in a non-empty open array of 32-bit Integers. It does not return the minimum representable Integer type constant; use [`Low`](Low.md) for a type/storage boundary.

**Edge cases and errors**

- An empty array is invalid. Never pass an empty array.
- A single element returns itself.
- Values remain exact 32-bit Integers; there is no floating conversion or locale behavior.
- Element-expression conversion/evaluation errors occur before the helper is entered.

**Related entries**

- [`MaxIntValue`](MaxIntValue.md) returns the largest array element.
- [`Low`](Low.md) returns an index or type minimum rather than an array value minimum.

### Additional AI Info

Check a normal input and this documented boundary before mapping the result of `MinIntValue`. An empty array is invalid. Never pass an empty array.

<small>Created 2026-07-15</small>
