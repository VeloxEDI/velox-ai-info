---
title: "VarArrayGet"
description: "Returns a copy of one element from a one-dimensional Variant array."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - variant
  - array
  - indexing
---

```Delphi
function VarArrayGet(var S: Variant; I: Integer): Variant;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Items: Variant;
begin
  Items := VarArrayCreate(2, varVariant);
  VarArraySet('EDI', 0, Items);
  Value := VarArrayGet(Items, 0); // EDI
end;
```

### Usage

`VarArrayGet` returns a copy of one element from a one-dimensional Variant array.

**Parameters and result**

| Item | Type | Description |
|---|---|---|
| `S` | `Variant` (`var`) | Existing one-dimensional Variant array. The `var` modifier requires a writable variable at the call site but Velox only reads it. |
| `I` | `Integer` | Index within the array's actual lower and upper bounds. Arrays made by Velox [`VarArrayCreate`](VarArrayCreate.md) are zero-based. |
| Result | `Variant` | Copy of the selected element, carrying that element's effective Variant type and value. |

### Additional Technical Info

`VarArrayGet` returns the element at index `I` from Variant array `S`. Although the declaration marks `S` as `var`, reading does not modify the array.

Velox verifies that the value is a Variant array and that its dimension count equals the number of supplied indexes.

The Velox Scripting compiler also lowers a direct Variant index read such as `Value := S[I]` through this registered function.

**Edge cases and errors**

- The wrapper always supplies exactly one index. A multidimensional Variant array fails the dimension-count check even if `I` would be valid in its first dimension.
- A non-array `S` raises a Variant invalid-argument/not-an-array error.
- An index below the lower bound or above the upper bound raises `EVariantBadIndexError`; there is no default or sentinel result.
- The index is not clamped and negative values are not automatically invalid when an externally created array genuinely has a negative lower bound. Arrays created through the Velox wrapper start at zero.
- The returned Variant is a managed copy. Changing the result does not assign back into the array cell; use [`VarArraySet`](VarArraySet.md) for mutation.

**Related entries**

- [`VarArrayCreate`](VarArrayCreate.md) creates the zero-based arrays used by most Velox scripts.
- [`VarArraySet`](VarArraySet.md) assigns an element through the matching one-index wrapper.
- [`VarType`](VarType.md) can distinguish an array Variant and inspect an element result.

### Additional AI Info

Read the function result for the selected cell. To change that cell, use [VarArraySet](VarArraySet.md) with the original array and index. For an array received from another system, establish its lower bound before treating zero as its first index.

<small>Created 2026-07-15</small>
