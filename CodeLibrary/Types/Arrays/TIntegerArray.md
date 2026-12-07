---
title: TIntegerArray
description: Stores a zero-based managed sequence of signed 32-bit integer values in Velox scripts.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, array, integer, longint, numeric]
---

```Delphi
TIntegerArray = array of LongInt
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  I: Integer;
  Values: TIntegerArray;
begin
  // TIntegerArray stores a zero-based managed sequence of signed 32-bit integer values in Velox scripts.
  SetLength(Values, 2);
  Values[0] := 3;
  Values[1] := 4;
  Value := 0;
  for I := 0 to High(Values) do
    Value := Value + Values[I];
end;
```

### Usage

`TIntegerArray` stores a zero-based managed sequence of signed 32-bit integer values in Velox scripts.

- External counts must be checked before allocation.

The caller must still define its acceptable count and total range.

#### Assignment and mutation

Array assignment does not immediately copy all elements. Changing `CopyOfValues[I]` can therefore change `Values[I]`. Changing the length can separate the arrays, but `SetLength(A, Length(A))` does not. Make an explicit element-by-element copy when independent editing is required.

Do not assume that a `TIntegerArray` is sorted, unique or stable unless the function returning it explicitly guarantees those properties.

### Additional Technical Info

`TIntegerArray` is registered by the Velox common scripting importer as `array of Integer`. The generated declaration displays `LongInt` because public Velox Scripting [`Integer`](../DataTypes/Integer.md) is a signed 32-bit alias of `LongInt`; the two declarations describe the same current element representation.

**Related Code Library entries**

- [Integer](../DataTypes/Integer.md) - signed 32-bit element behavior.
- [Arrays](../Arrays.md) - shared dynamic-array behavior and safe-copy guidance.

### Additional AI Info

When choosing a companion entry for `TIntegerArray`, consider [Integer](../DataTypes/Integer.md) — stores Velox scripting's fixed signed 32-bit LongInt-compatible value rather than a platform-sized integer.

<small>Created 2026-07-15</small>
