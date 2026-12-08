---
title: "Int"
description: "Returns the integer part of an Extended value by rounding toward zero while retaining a floating-point result."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mathematics
  - truncation
  - floating-point
---

```Delphi
function Int(E: Extended): Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Int(-12.875); // -12.0
end;
```

### Usage

Returns the integer part of an Extended value by rounding toward zero while retaining a floating-point result.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `E` | `Extended` | Value whose fractional component is to be discarded. |

**Returns**

The integer-valued `Extended` nearest to `E` in the direction of zero.

| Input | Result |
|---|---|
| `12.875` | `12.0` |
| `-12.875` | `-12.0` |
| `0.75` | `0.0` |
| `-0.75` | zero, with signed-zero representation dependent on the RTL path |

This is truncation, not floor: `Int(-12.875)` is `-12`, not `-13`.

### Additional Technical Info

`Int` removes the fractional part of a real value by rounding toward zero. Unlike [`Trunc`](../Numeric/Trunc.md), it returns an `Extended` floating-point result rather than an integer result.

This is the Velox Scripting standard function and delegates directly to `System.Int`.

`System.Int` rounds toward zero while retaining a floating-point return type.

**Edge cases and quirks**

- A value already having no representable fractional part is returned unchanged.
- Sufficiently large floating-point values have no stored fractional bits even when their source decimal text appeared to contain a fraction.
- The result remains floating point. Use it when subsequent calculations need `Extended`; use `Trunc` when an integer return and its range rules are required.
- Infinity and NaN are floating-point special values rather than ordinary integers. Their propagation or exception behaviour depends on the RTL target and active exception mask.
- Signed zero is numerically equal to zero. Do not use this function when preservation of a negative-zero sign bit is a business requirement.

**Errors and side effects**

The operation is pure. The wrapper performs no range check or exception translation. Exceptional floating-point input can signal through Velox according to the process floating-point environment.

**Related entries**

- [`Abs`](Abs.md) removes a sign without removing a fraction.
- [`Trunc`](../Numeric/Trunc.md) also rounds toward zero but returns an integer.

### Additional AI Info

When choosing a companion entry for `Int`, consider [Trunc](../Numeric/Trunc.md) — discards an Extended value's fraction toward zero and narrows the result to a 32-bit LongInt.

**Result** The integer-valued `Extended` nearest to `E` in the direction of zero.

<small>Created 2026-07-15</small>
