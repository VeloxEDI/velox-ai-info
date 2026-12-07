---
title: "Max"
description: "Return the greater of two numbers."
sidebar_position: 21
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - numeric
  - maximum
  - floating-point
---

```Delphi
Function Max( const A, B : Extended): Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Charge for at least 5 kg, even when the parcel weighs less.
  Value := Max(3.75, 5.0);  // 5.0
end;
```

### Usage

Use `Max` to select the greater of two values. For example, use it to keep the billable weight at or above the minimum chargeable weight. The arguments can be whole numbers or fractions. The result has type `Extended`.

### Additional Technical Info

If either input is `NaN`, the result is `NaN`. To select the lesser value, use [Min](Min.md). To compare numbers with a tolerance, use [CompareValue](CompareValue.md).

### Additional AI Info

Use distinguishable sample values for `A`, `B` when checking `Max`. They share the `Extended` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
