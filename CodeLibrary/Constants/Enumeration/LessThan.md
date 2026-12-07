---
title: LessThan
description: Identifies the negative ordering result returned when a Velox numeric comparison places the left value below the right value.
sidebar_position: 161
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - constant
  - comparison
  - ordering
  - less-than
---

```Delphi
LessThan = -1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Relationship: Integer;
begin
  // LessThan identifies the negative ordering result returned when a Velox numeric comparison places the left value below the right value.
  Relationship := CompareValue(9.5, 10.0);

  if Relationship = LessThan then
    Value := 'Below target';
end;
```

### Usage

`LessThan` identifies the negative ordering result returned when a Velox numeric comparison places the left value below the right value.

**Meaning of the result**

For ordinary finite inputs, a result of `LessThan` means the left operand is below the right operand after applying the comparison's equality tolerance. It does not necessarily mean the raw Pascal expression `A < B` is sufficient: values within the inclusive tolerance band return [`Same`](Same.md).

- [`CompareValue`](../../Functions/Comparison/CompareValue.md) omits epsilon, so Velox calculates a magnitude- and platform-dependent default tolerance.
- [`CompareValueEpsilon`](../../Functions/Comparison/CompareValueEpsilon.md) uses the explicit absolute tolerance supplied by the script; zero still selects Velox's calculated default.

### Additional Technical Info

`LessThan` is the `LongInt` result code for the lower branch of Velox's three-way numeric comparison.

`vxCommonNumber` declares the value as `-1`.

Velox returns a `TValueRelationship` in the range `-1..1`; `LessThan` deliberately mirrors its `LessThanValue` value.

**Edge cases and quirks**

- The constant represents a result; it does not perform a comparison by itself.
- A difference exactly equal to a valid positive epsilon is classified as `Same`, not `LessThan`.
- With a `NaN` operand, same test and `<` branch do not produce `LessThan`; the current implementation falls through to the greater result. Validate finite values when a total mathematical ordering is required.
- Default-tolerance results can differ between Win32 and Win64 because `Extended` precision and resolution differ.
- Do not use `LessThan` as a generic negative status, sort callback result or error code unless that consumer explicitly accepts the Velox comparison contract.

**Type and conversion boundaries**

The imported type is `LongInt`, even though the value corresponds to bounded `TValueRelationship`. Store it in `Integer`, `LongInt` or a carefully validated `Variant`; an arbitrary negative value is not automatically `LessThan`.

**Errors**

Referencing the constant does not raise. The comparison that produces it can fail earlier if a dynamic input cannot convert to the required numeric type.

**Related entries**

- [`Same`](Same.md) is the zero/equal result.
- [`MoreThan`](MoreThan.md) is the positive/greater result.
- [`LessThanValue`](../../Functions/Comparison/LessThanValue.md) exposes this branch as a Boolean.
- [`LessThanValueEpsilon`](../../Functions/Comparison/LessThanValueEpsilon.md) exposes it with an explicit tolerance.

### Additional AI Info

When choosing a companion entry for `LessThan`, consider [Same](Same.md) — identifies the zero ordering result returned when a Velox numeric comparison treats two values as equal within tolerance.

<small>Created 2026-07-15</small>
