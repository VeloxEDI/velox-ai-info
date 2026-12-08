---
title: "Discounted"
description: "Calculate the price after a percentage discount."
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - accounting
  - discount
  - net-value
---

```Delphi
Function Discounted( aValue, aDiscPC : Extended) : Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Apply a 12.5% discount to a price of 250.
  Value := Discounted(250, 12.5);  // 218.75
end;
```

### Usage

Use `Discounted` when you need the net price after a discount. Pass the original price first and the discount as a percentage second.

### Additional Technical Info

Use [DiscountAmount](DiscountAmount.md) to record the discount itself in a separate field. The result is unrounded. Apply the rounding rule required by the destination field.

### Additional AI Info

For an 80.00 line with a 15% discount, map 68.00 to the payable amount. If the destination is the discount field, use [DiscountAmount](DiscountAmount.md) to obtain 12.00. Pass 15 for the rate.

<small>Created 2026-07-15</small>
