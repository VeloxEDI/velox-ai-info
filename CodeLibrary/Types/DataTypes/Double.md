---
title: Double
description: Stores an IEEE 754 binary64 approximate real value with about fifteen to sixteen significant decimal digits.
sidebar_position: 6
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, type, double, floating-point, binary64, precision]
---

```Delphi
Double
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Total: Double;
  Count: Double;
  Ratio: Double;
begin
  // Double stores an IEEE 754 binary64 approximate real value with about fifteen to sixteen significant decimal digits.
  Total := 0;
  Count := 2;
  Ratio := 2;
  if Count <> 0 then
    Ratio := Total / Count;
  Value := Ratio;
end;
```

### Usage

`Double` stores an IEEE 754 binary64 approximate real value with about fifteen to sixteen significant decimal digits.

### Additional Technical Info

`Double` is Velox Scripting base type `btDouble`, mapped directly to 8-byte IEEE 754 binary64 value. It provides approximately 15-16 significant decimal digits and a very large exponent range.

Most decimal fractions, including `0.1`, cannot be represented exactly. Avoid direct equality for calculated measurements; compare within a domain-appropriate tolerance. Do not use Double for identifiers or exact monetary values when [`Currency`](Currency.md) or a validated decimal string/schema is appropriate.

Binary64 exactly represents integers only through `2^53` (`9,007,199,254,740,992`). A 64-bit integer sent through Double/JavaScript JSON can lose low digits above that boundary.

NaN and infinity are possible at the representation level, although a particular arithmetic/import path may raise under the process floating-point mode. Many JSON/database consumers reject non-finite values. Validate `IsNan`/`IsInfinite` where available before interchange.

Text parsing/formatting can be locale-dependent. Use explicit invariant format functions for protocols and persisted text.

### Additional AI Info

For a real script declaration that uses `Double`, start with [DaySpan](../../Functions/DateTime/DaySpan.md), [HourSpan](../../Functions/DateTime/HourSpan.md). Match the parameter or result type there before choosing a conversion or assigning a literal.

<small>Created 2026-07-15</small>
