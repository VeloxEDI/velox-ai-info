---
title: "Math"
description: "Elementary Extended-precision magnitude, trigonometric, power, root and integer-part functions plus Pi."
sidebar_position: 19
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - math
  - floating-point
  - trigonometry
  - power
---

The Math group exposes elementary operations over Velox Scripting/`Extended` values. Most are modified Velox Scripting standard functions or direct Velox Math bindings; `NthRoot` is a Velox helper implemented through logarithm and exponentiation.

## Common tasks

- Use [`Abs`](Math/Abs.md) for magnitude and [`Int`](Math/Int.md) for a floating-point integer part rounded toward zero.
- Use [`Sin`](Math/Sin.md) and [`Cos`](Math/Cos.md) with angles in radians; [`Pi`](Math/Pi.md) supplies the matching constant.
- Use [`Power`](Math/Power.md) for an `Extended` base and signed integer exponent.
- Use [`Sqrt`](Math/Sqrt.md) for a principal square root and [`NthRoot`](Math/NthRoot.md) only within its documented positive-input/logarithmic domain.

## Numeric model

These functions use binary floating-point. Results are approximations and can contain rounding error; they are not exact decimal currency calculations. `Extended` precision and storage are platform dependent, so do not make an interchange format or equality threshold depend on undocumented extra precision.

Trigonometric inputs are radians, not degrees. Convert explicitly when source data uses degrees:

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Degrees: Extended;
begin
  // Convert an angle of 90 degrees to radians.
  Degrees := 90;
  Value := Degrees * Pi / 180;
end;
```

## Domains and exceptional values

Square root, logarithmic nth-root construction and power operations have mathematical domains.

`NaN` and infinity do not behave like ordinary ordered numbers. Validate externally supplied values before using a result in equality, range, array-size or loop decisions. Use the [Numeric](Numeric.md) group for integer bounds, rounding algorithms and pseudo-random values; those entries have different result widths and global-state behavior.

No group-wide rounding or tolerance policy is applied. Choose and document one at the integration boundary when a result will be compared, serialized or stored at fixed precision.

## Additional AI Info

Start from the destination’s numeric contract. An integer-valued answer can still have a floating-point type. Check a fractional and a negative input before choosing truncation or rounding.
