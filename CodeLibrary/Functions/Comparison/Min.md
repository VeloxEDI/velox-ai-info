---
title: "Min"
description: "Return the lesser of two numbers."
sidebar_position: 22
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - comparison
  - numeric
  - minimum
  - floating-point
---

```Delphi
Function Min( const A, B : Extended): Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // A customer requests 20 units. Only 12 are in stock.
  Value := Min(20, 12);  // 12
end;
```

### Usage

Use `Min` to select the lesser of two values. For example, use it to limit the accepted quantity to the available stock. The arguments can be whole numbers or fractions. The result has type `Extended`.

### Additional Technical Info

If either input is `NaN`, the result is `NaN`. To select the greater value, use [Max](Max.md). To compare numbers with a tolerance, use [CompareValue](CompareValue.md).

### Additional AI Info

Use distinguishable sample values for `A`, `B` when checking `Min`. They share the `Extended` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
