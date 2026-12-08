---
title: "Abs"
description: "Returns the non-negative magnitude of an Extended floating-point value by clearing its sign."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - mathematics
  - absolute-value
  - floating-point
---

```Delphi
function Abs(E: Extended): Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Abs(-125.75); // 125.75
end;
```

### Usage

`Abs` returns the non-negative magnitude of an Extended floating-point value by clearing its sign.

**Parameters**

| Name | Type | Description |
|---|---|---|
| `E` | `Extended` | Floating-point value whose sign is to be removed. Integer arguments are converted to `Extended` for this declaration. |

**Returns**

The same floating-point magnitude as `E`, with the sign cleared. The return type remains `Extended`; this entry does not return an integer and does not round the value.

### Additional Technical Info

`Abs` returns the magnitude of an `Extended` value. Negative finite input becomes positive, while positive input and positive zero are unchanged.

This is the Velox Scripting standard function, not a Velox-specific numeric helper.

There is no Velox validation, conversion to `Variant`, configuration access or flow-state change.

**Edge cases and quirks**

- `Abs(-0.0)` is positive zero because the floating-point implementation clears the sign bit.
- Positive and negative infinity both produce positive infinity.
- A NaN remains a NaN. Clearing the sign can change its sign bit, but does not make it a number or make equality comparisons useful.
- The overload visible to Velox accepts `Extended`. It is different from integer overloads, so integer minimum-value overflow associated with fixed-width integer absolute value does not apply here.
- `Extended` precision follows the host Windows target. In targets where `Extended` aliases `Double`, retaining the `Extended` name does not add 80-bit precision.

**Errors and side effects**

The operation is pure and normally does not raise for finite values, infinities or a quiet NaN. A signalling NaN or a non-default floating-point environment can still produce a hardware floating-point exception.

**Related entries**

- [`Sqrt`](Sqrt.md) returns a principal square root rather than merely removing a sign.
- [`Int`](Int.md) removes a fractional part by rounding toward zero.

### Additional AI Info

When choosing a companion entry for `Abs`, consider [Sqrt](Sqrt.md) — returns the principal square root of an Extended floating-point value.

**Result** The same floating-point magnitude as `E`, with the sign cleared. The return type remains `Extended`; this entry does not return an integer and does not round the value.

<small>Created 2026-07-15</small>
