---
title: "Random"
description: "Random advances Velox's shared across the Velox process linear-congruential generator and returns an Extended value in [0,1)."
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - numeric
  - random
  - state
---

```Delphi
function Random: Extended;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := Random; // pseudo-random Extended from 0 inclusive to 1 exclusive
end;
```

### Usage

`Random` advances Velox's shared across the Velox process linear-congruential generator and returns an Extended value in [0,1).

**Parameters**

`Random` has no parameters. It can be called without parentheses.

**Returns**

One of 2^32 possible values formed as the next unsigned 32-bit generator output multiplied by `2^-32`. Zero is possible; one is not.

### Additional Technical Info

`Random` returns the next pseudo-random floating-point value from process-global generator. The result is greater than or equal to zero and strictly less than one.

This generator is deterministic, shared and non-cryptographic. It is suitable for low-risk sampling/test variation where sequence coupling is acceptable, not for passwords, tokens, identifiers, security decisions or independent concurrent simulations.

**Precision and target behaviour**

The public return type is `Extended`, but the scale constant is a `Double` and the entropy is only 32 bits. Win64 aliases `Extended` to `Double`; Win32 may carry the scaled value in wider precision, but that does not create more random states.

**Side effects**

The only direct side effect is mutation of process-global pseudo-random state. There is no log, database write or operating-system entropy read per call.

**Related entries**

- [`RandomInt`](RandomInt.md) maps this value to an inclusive rounded Integer range with a biased distribution.
- [`Randomize`](Randomize.md) timing-seeds the shared generator.
- [`RandomizeSeed`](RandomizeSeed.md) establishes a repeatable sequence only when no other shared random call intervenes.

### Additional AI Info

For a worked use of `Random` inside another operation, see the example for [Randomize](Randomize.md).

**Result** One of 2^32 possible values formed as the next unsigned 32-bit generator output multiplied by `2^-32`. Zero is possible; one is not.

<small>Created 2026-07-15</small>
