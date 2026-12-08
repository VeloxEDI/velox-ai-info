---
title: "SameValue"
description: "SameValue tests whether two Extended values differ by no more than Velox's calculated default tolerance."
sidebar_position: 28
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - floating-point
  - epsilon
  - equality
---

```Delphi
Function SameValue( const A, B : Extended): Boolean
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // SameValue tests whether two Extended values differ by no more than Velox's calculated default tolerance.
  Value := SameValue(10.0, 10.0);
  // Returns True.
end;
```

### Usage

`SameValue` tests whether two Extended values differ by no more than Velox's calculated default tolerance.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `A` | `Extended`, `const` | First value. |
| `B` | `Extended`, `const` | Second value. |

**Returns**

For ordinary finite operands, `True` when their absolute difference is less than or equal to Velox's calculated tolerance; otherwise `False`.

**Behaviour**

The tolerance scales from the smaller operand magnitude and has a platform-resolution floor. Equal finite values and positive/negative zero are same. A finite difference exactly on the tolerance boundary is also same.

**Errors**

The function does not raise merely because an operand is infinite or `NaN`; it returns the source-defined Boolean. A caller value that cannot convert to `Extended` can fail before entry.

**Usage notes**

Validate operands as finite when exceptional IEEE values are possible. Use [`SameValueEpsilon`](SameValueEpsilon.md) when the domain supplies an explicit allowed difference, and use decimal rounding/minor-unit rules for monetary equality.

### Additional Technical Info

`SameValue` performs approximate equality for two `Extended` values using calculated default tolerance. It is not bitwise equality and does not apply decimal rounding.

```text
Epsilon = max(min(abs(A), abs(B)) * ExtendedResolution,
              ExtendedResolution)
```

It then subtracts the smaller value from the larger and uses an inclusive `<= Epsilon` comparison. `ExtendedResolution` is `1E-16` when `Extended` is a true 80-bit type and `1E-12` when it aliases `Double`.

**Edge cases and quirks**

- Win32 and Win64 can calculate different tolerances for the same source literals because `Extended` precision and `ExtendedResolution` differ.
- Near zero, the resolution floor can treat distinct small values as same.
- Any `NaN` operand returns `False`; subtraction/comparison with `NaN` never satisfies the inclusive boundary.
- Equal same-signed infinities return `False` because infinity minus itself is `NaN`.
- Opposite infinities are a surprising default-tolerance case: both absolute magnitudes are infinite, so the calculated epsilon becomes positive infinity and the infinite difference satisfies `<= Epsilon`. They can therefore return `True`.
- A finite value and an infinity return `False` because the calculated tolerance is based on the finite magnitude.
- Signed zero is not distinguished. Use a representation-level test if the sign bit matters.

**Related entries**

- [`SameValueEpsilon`](SameValueEpsilon.md) accepts an explicit tolerance.
- [`CompareValue`](CompareValue.md) uses this same test before returning an ordering.
- [`IsZero`](IsZero.md) compares one value against zero with the resolution floor.

### Additional AI Info

Use distinguishable sample values for `A`, `B` when checking `SameValue`. They share the `Extended` type, so a successful compile alone cannot detect reversed arguments.

**Result** For ordinary finite operands, `True` when their absolute difference is less than or equal to Velox's calculated tolerance; otherwise `False`.

<small>Created 2026-07-15</small>
