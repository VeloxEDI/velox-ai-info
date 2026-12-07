---
title: "TaxInclusive"
description: "Calculate a total price including tax."
sidebar_position: 5
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - accounting
  - tax
  - inclusive-value
---

```Delphi
Function TaxInclusive( aValue, aTaxRate : Extended) : Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Add 15% tax to a price of 200.
  Value := TaxInclusive(200, 15);  // 230
end;
```

### Usage

Use `TaxInclusive` when you know the price before tax and need the total including tax. Pass the price first and the tax rate as a percentage second.

### Additional Technical Info

Use [TaxAmount](TaxAmount.md) for the tax component. The result is unrounded. Apply the rounding rule required by the destination field.

### Additional AI Info

Use distinguishable sample values for `aValue`, `aTaxRate` when checking `TaxInclusive`. They share the `Extended` type, so a successful compile alone cannot detect reversed arguments.

<small>Created 2026-07-15</small>
