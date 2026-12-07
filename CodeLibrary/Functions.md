---
title: Functions
description: Reference groups for callable operations exposed to Velox scripts.
sidebar_position: 3
classification: public
status: approved
owner: Cam Hart
keywords:
  - velox
  - scripting
  - functions
  - procedures
---

This section contains the functions and procedures registered with the Velox scripting compiler.

## Common tasks

- Use **Conversion**, **Date & Time**, **Format**, **Numeric** and **String** for value transformations.
- Use **Data** and **Velox** for operations tied to the current integration and its data context.
- Use **File**, **Email**, **HTTP-related classes**, **Program Control** and similar effectful groups only after reviewing their side effects and failure behaviour.
- Use **Comparison** and **If..Else** when source values may be `Null`, empty or represented by a Variant.

## Important behaviour

Parameter modes matter: `const` values are inputs, while `var` and `out` parameters can change a caller-owned variable. Functions return a value; procedures normally communicate through side effects or mutable parameters.

An entry can be a wrapper. Do not infer safety or purity from a name: entries can perform database work, allocate objects, write files, make network calls or update shared Velox state.

## Edge cases and quirks

Only registered declarations are callable. Variant coercion, locale-sensitive conversion, path handling and exception propagation are entry-specific and are documented on the physical child page.

## Related groups

- **Scripting Guide > Functions** — how to read and call registered declarations.
- **Types** — parameter and return types used by functions.
- **Classes** — methods called through an object rather than as global routines.

## Additional AI Info

For two similarly named operations, check parameter order and the observable outcome. For example, [TaxAmount](Functions/Accounting/TaxAmount.md) supplies the tax field and [TaxInclusive](Functions/Accounting/TaxInclusive.md) supplies the gross total.
