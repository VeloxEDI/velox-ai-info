---
title: MoreThan
description: Identifies the positive ordering result returned when a Velox numeric comparison places the left value above the right value.
sidebar_position: 173
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - constant
  - comparison
  - ordering
  - greater-than
---

```Delphi
MoreThan = 1
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Relationship: Integer;
begin
  // MoreThan identifies the positive ordering result returned when a Velox numeric comparison places the left value above the right value.
  Relationship := CompareValue(10.5, 10.0);

  if Relationship = MoreThan then
    Value := 'Above target';
end;
```

### Usage

`MoreThan` identifies the positive ordering result returned when a Velox numeric comparison places the left value above the right value.

**Meaning of the result**

For ordinary finite inputs, `MoreThan` means the left operand is above the right operand by more than the comparison's equality tolerance. Values inside or exactly on the inclusive tolerance boundary produce [`Same`](Same.md), not `MoreThan`.

- [`CompareValue`](../../Functions/Comparison/CompareValue.md) uses Velox's calculated default tolerance.
- [`CompareValueEpsilon`](../../Functions/Comparison/CompareValueEpsilon.md) uses the supplied absolute tolerance; zero requests the calculated default.

### Additional Technical Info

`MoreThan` is the `LongInt` result code for the upper branch of Velox's three-way numeric comparison.

`vxCommonNumber` declares the value as one.

The native routine returns a `TValueRelationship` in the range `-1..1`; `MoreThan` mirrors `GreaterThanValue`.

**Edge cases and quirks**

- The constant labels a return branch and does not perform a comparison itself.
- Current Velox logic tests approximate equality, then `A < B`, and otherwise returns the greater result. Consequently a `NaN` operand can produce `MoreThan` even though no mathematical greater-than relationship exists.
- Equal same-signed infinities can also reach the `MoreThan` fallback because their difference is `NaN`. Opposite infinities have separate default-tolerance surprises. Validate finiteness for strict ordering.
- A negative or `NaN` explicit epsilon can prevent equal finite operands from entering the same branch; because `<` is then false, equal operands can return `MoreThan`.
- Default-tolerance boundaries can differ between Win32 and Win64 due to `Extended` precision.

**Type and conversion boundaries**

`MoreThan` and Boolean [`True`](True.md) both have numeric representation one, but their meanings and intended types differ. Use `Relationship = MoreThan` for a comparison code and use `True` for a logical value. An arbitrary positive value is not automatically `MoreThan`.

**Errors**

Referencing the constant does not raise. Dynamic input conversion can fail before a comparison returns it.

**Related entries**

- [`LessThan`](LessThan.md) is the negative/lower result.
- [`Same`](Same.md) is the zero/equal result.
- [`MoreThanValue`](../../Functions/Comparison/MoreThanValue.md) exposes this branch as a Boolean.
- [`MoreThanValueEpsilon`](../../Functions/Comparison/MoreThanValueEpsilon.md) exposes it with an explicit tolerance.

### Additional AI Info

When choosing a companion entry for `MoreThan`, consider [Same](Same.md) — identifies the zero ordering result returned when a Velox numeric comparison treats two values as equal within tolerance.

<small>Created 2026-07-15</small>
