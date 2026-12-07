---
title: Order_Confirmed
description: Identifies the Confirmed order lifecycle state as Order_Status.Num value 4 for Velox scripts and order event configuration.
sidebar_position: 388
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - order
  - lifecycle-status
  - constant
---

```Delphi
Order_Confirmed = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OrderStatusNum: Integer;
begin
  OrderStatusNum := Order_Confirmed;
  Value := GetOrderStatusCode(OrderStatusNum); // 'Confirmed'
end;
```

### Usage

`Order_Confirmed` identifies the Confirmed order lifecycle state as Order_Status.Num value 4 for Velox scripts and order event configuration.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `4` |
| Canonical text | `Confirmed` through [`Order_Confirmed_String`](./Order_Confirmed_String.md) |
| Database domain | `Order_Status.Num` |

### Additional Technical Info

`Order_Confirmed` is the `LongInt` identifier for the **Confirmed** order lifecycle state. Its fixed value is `4`. Use it with order `StatusNum` fields, the order-status conversion functions and order status-event configuration.

Reading the constant identifies a state; it does not transition an order, persist a value or dispatch an event.

**Behaviour**

Use `Order_Confirmed` only with a field or API that explicitly uses the order lifecycle-status domain. [`GetOrderStatusCode`](../../Functions/Velox/GetOrderStatusCode.md) returns `Confirmed` for this value. [`GetOrderStatusNum`](../../Functions/Velox/GetOrderStatusNum.md) recognises that token case-insensitively but does not trim whitespace.

`Order_Event_Type` can associate an order type/status pair with send or notification event types. Some seeded combinations contain null event columns, particularly for later lifecycle states, so this constant does not guarantee that any event is configured or sent.

**Edge cases and quirks**

- Do not confuse lifecycle `StatusNum` with a general `Status` column. General status uses the separate issue/presentation scale, not values 1-7 from `Order_Status`.
- Numeric values are not type-safe in Velox Scripting and overlap other type/status families. Use the identifier belonging to the documented field domain.
- `Order_Status` stores the text in `Description`; it has no separate `Code` column.
- The number-to-text converter returns `Null` for `Null` or an unsupported number rather than selecting a default state.

**Side effects**

Reading `Order_Confirmed`, expanding its numeric tag or comparing it has no I/O or state-changing side effect. Database writes, lifecycle transitions and event dispatch belong to the caller or module.

**Errors**

A value from the wrong numeric domain can select incorrect logic, and persistence outside valid `Order_Status` keys can fail a relevant foreign-key constraint.

**Remarks**

It exercises only the fixed numeric-to-code converter.

**Related entries**

- [`Order_Confirmed_String`](./Order_Confirmed_String.md) is the paired canonical text.
- [`GetOrderStatusCode`](../../Functions/Velox/GetOrderStatusCode.md) maps supported numbers to text.
- [`GetOrderStatusNum`](../../Functions/Velox/GetOrderStatusNum.md) maps recognised text to a number.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use `Order_Confirmed` for the numeric key and [Order_Confirmed_String](Order_Confirmed_String.md) for the text value. Match the field to `Order_Status.Num`.

<small>Created 2026-07-15</small>
