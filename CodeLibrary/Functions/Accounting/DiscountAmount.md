---
title: "DiscountAmount"
description: "Find the discount amount for a price and percentage."
sidebar_position: 1
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - accounting
  - discount
  - percentage
---

```Delphi
Function DiscountAmount( aValue, aDiscPC : Extended) : Extended
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Calculate the discount on a line priced at 250.
  Value := DiscountAmount(250, 12.5);  // 31.25
end;
```

### Usage

Use `DiscountAmount` to fill the discount field on an invoice line. Pass the price before discount and the discount percentage. For 12.5%, pass `12.5`.

### Additional Technical Info

To get the price after discount, use [Discounted](Discounted.md). The result is unrounded. Apply the rounding rule required by the destination field.

### Additional AI Info

For an 80.00 line at 15%, map 12.00 to the discount field. Use [Discounted](Discounted.md) for the reduced line amount of 68.00. Apply the destination’s rounding rule after choosing the correct value.

<small>Created 2026-07-15</small>
