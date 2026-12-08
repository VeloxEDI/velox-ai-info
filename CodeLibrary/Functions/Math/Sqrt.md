---
title: "Sqrt"
description: "Returns the principal square root of an Extended floating-point value."
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mathematics
  - square-root
  - floating-point
---

```Delphi
function Sqrt(E: Extended): Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Sqrt(144); // 12
end;
```

### Usage

`Sqrt` returns the principal square root of an Extended floating-point value.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `E` | `Extended` | Radicand. Use a finite value greater than or equal to zero for an ordinary real result. |

**Returns**

The `Extended` principal square root. The result is approximate unless the value is exactly representable in binary floating point.

### Additional Technical Info

`Sqrt` returns the principal square root of an `Extended` floating-point value. For a positive finite input, it returns the non-negative value which, when squared, approximates the input.

This is the Velox Scripting standard function and delegates directly to `System.Sqrt`.

`System.Sqrt` performs the platform operation and returns an `Extended`.
Velox Scripting stores the result through `Stack.SetReal`.

**Edge cases and quirks**

- `Sqrt(0)` is zero. IEEE square root can retain the sign of negative zero even though positive and negative zero compare equal.
- A negative finite value has no real square root. It causes an invalid floating-point condition rather than returning a complex number.
- Positive infinity returns positive infinity under normal IEEE behaviour.
- NaN remains non-numeric and can propagate or signal according to its form and the active floating-point environment.
- Results that feed equality or threshold logic should be compared with an appropriate tolerance because input and output can both be rounded.
- `Extended` precision depends on Windows target; common 64-bit targets alias it to `Double`.

**Errors and side effects**

With floating-point invalid exceptions unmasked, a negative radicand can raise into the script; with the condition masked, the hardware can return NaN. Velox does not normalize these alternatives, so scripts should validate `E >= 0` when invalid input is possible.

**Related entries**

- [`NthRoot`](NthRoot.md) calculates other roots for strictly positive values.
- [`Power`](Power.md) raises a value to an integer exponent.
- [`Abs`](Abs.md) removes a sign but does not calculate a root.

### Additional AI Info

When choosing a companion entry for `Sqrt`, consider [NthRoot](NthRoot.md) — computes an nth root of a positive Extended value through base-10 logarithm and exponentiation.

**Result** The `Extended` principal square root. The result is approximate unless the value is exactly representable in binary floating point.

<small>Created 2026-07-15</small>
