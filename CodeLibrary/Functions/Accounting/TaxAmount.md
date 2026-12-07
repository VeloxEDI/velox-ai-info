---
title: "TaxAmount"
description: "Calculate the tax amount on a price before tax using a percentage rate."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - accounting
  - tax
  - percentage
---

```Delphi
Function TaxAmount( aValue, aTaxRate : Extended) : Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Calculate the tax on an invoice line priced at 19.75 before tax.
  Value := TaxAmount(19.75, 12.5);  // The tax amount is 2.46875.
end;
```

### Usage

Use `TaxAmount` to fill a tax amount field when you have the price before tax and the tax rate. Pass the price first and the rate as a percentage second. For a 15% rate, pass `15`.

The function returns the tax amount before rounding. If the destination field requires a rounded amount, apply the rounding rule for that field. [RoundAs](../Numeric/RoundAs.md) lets you choose the rounding method and number of decimal places.

### Additional Technical Info

Use [TaxInclusive](TaxInclusive.md) when you need the total price including tax. If your starting price already includes tax, use [TaxExclusive](TaxExclusive.md) to find the price before tax. Subtract that price from the original total to get the tax component.

### Additional AI Info

For a tax-exclusive line of 80 at 15%, expect a tax field of 12 and a gross field of 92. Map the return value to the tax field. If the input is already gross, establish the net amount first. Choose the rounding point from the invoice rules (per line or on the total).

<small>Created 2026-07-15</small>
