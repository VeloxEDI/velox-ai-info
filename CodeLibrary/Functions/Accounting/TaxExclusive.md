---
title: "TaxExclusive"
description: "Find the price before tax from a tax-inclusive total."
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - accounting
  - tax
  - exclusive-value
---

```Delphi
Function TaxExclusive( aValue, aTaxRate : Extended) : Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Find the price before tax in a total of 230 that includes 15% tax.
  Value := TaxExclusive(230, 15);  // 200
end;
```

### Usage

Use `TaxExclusive` when the price already includes tax and you need the price before tax. Pass the inclusive total first and the tax rate as a percentage second. A rate of `-100` would divide by zero.

### Additional Technical Info

Subtract the returned price from the original total to find the tax component. If you already have the price before tax, use [TaxAmount](TaxAmount.md). The result is unrounded. Apply the rounding rule required by the destination field.

### Additional AI Info

Use distinguishable sample values for `aValue`, `aTaxRate` when checking `TaxExclusive`. They share the `Extended` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
