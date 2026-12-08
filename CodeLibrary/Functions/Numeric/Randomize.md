---
title: "Randomize"
description: "Reseeds Velox's shared pseudo-random generator from current Windows timing."
sidebar_position: 14
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - numeric
  - random
  - seed
---

```Delphi
procedure Randomize;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Reseeds Velox's shared pseudo-random generator from current Windows timing.
  Randomize;
  Value := Random;
end;
```

### Usage

`Randomize` reseeds Velox's shared pseudo-random generator from current Windows timing. The new state affects subsequent `Random` and `RandomInt` calls throughout the same Designer, Service or API Service process.

### Additional Technical Info

`vxCommonNumber.Randomize` now calls `System.Randomize` directly. It no longer assigns `GetTickCount` to `RandSeed` first, removing the range-check failure that could occur during the upper half of the 32-bit tick-count cycle.

Call it only when that shared reseed is intended. Repeated row/event calls can degrade predictability and couple otherwise unrelated flows.

On Windows, `System.Randomize` obtains a high-resolution `QueryPerformanceCounter` value and falls back to `GetTickCount` if necessary.
It combines one generated value with that counter.
`DefaultRandomize` XORs the high and low 32-bit halves and replaces `RandSeed`.

**Errors and platform assumptions**

The reviewed product uses the Windows implementation. Performance-counter failure is handled by `System.Randomize` using its tick-count fallback.

**Related entries**

- [`Random`](Random.md) consumes the shared state.
- [`RandomInt`](RandomInt.md) consumes the same state with biased rounding.
- [`RandomizeSeed`](RandomizeSeed.md) directly sets a repeatable signed 32-bit seed, subject to shared-state interference.

### Additional AI Info

When choosing a companion entry for `Randomize`, consider [Random](Random.md) — random advances Velox's shared across the Velox process linear-congruential generator and returns an Extended value in [0,1).

Call it only when that shared reseed is intended. Repeated row/event calls can degrade predictability and couple otherwise unrelated flows.

<small>Created 2026-07-15</small>
