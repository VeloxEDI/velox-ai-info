---
title: "Accounting"
description: "Percentage-based tax and discount calculations exposed to Velox scripts."
sidebar_position: 1
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - accounting
  - tax
  - discount
  - percentages
---

Choose the calculation that matches the value you have and the field you want to fill. Pass the percentage as a number such as `15` for 15%.

| Starting value | Required result | Function |
| --- | --- | --- |
| Price before tax | Tax amount | [TaxAmount](Accounting/TaxAmount.md) |
| Price before tax | Total including tax | [TaxInclusive](Accounting/TaxInclusive.md) |
| Total including tax | Price before tax | [TaxExclusive](Accounting/TaxExclusive.md) |
| Price before discount | Discount amount | [DiscountAmount](Accounting/DiscountAmount.md) |
| Price before discount | Price after discount | [Discounted](Accounting/Discounted.md) |

These functions return an unrounded result. Apply the rounding rule for the destination field when necessary.
