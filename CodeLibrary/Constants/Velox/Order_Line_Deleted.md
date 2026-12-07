---
title: Order_Line_Deleted
description: Identifies the Deleted order-line comparison state as Order_Line_Status.Num value 4 for Velox scripts and mappings.
sidebar_position: 396
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - order
  - order-line-status
  - constant
---

```Delphi
Order_Line_Deleted = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetOrderLineStatusCode(Order_Line_Deleted); // 'Deleted'
end;
```

### Usage

`Order_Line_Deleted` identifies the Deleted order-line comparison state as Order_Line_Status.Num value 4 for Velox scripts and mappings.

**Value**

| Property | Value |
|---|---|
| Script type | `LongInt` |
| Numeric value | `4` |
| Canonical text | `Deleted` |
| Database domain | `Order_Line_Status.Num` |
| Data field | `Order_Line.StatusNum` |

### Additional Technical Info

`Order_Line_Deleted` is the `LongInt` identifier for the **Deleted** order-line comparison state. Its fixed value is `4`, paired with [`Order_Line_Deleted_String`](./Order_Line_Deleted_String.md). It describes the line comparison/result domain and does not delete a database row by itself.

Velox declares and registers the fixed `LongInt` value `4`.

**Behaviour**

Use `Order_Line_Deleted` only in the order-line comparison state domain. The fixed reverse converter recognises the canonical token without querying the database. Reading or comparing the constant does not assign `Order_Line.StatusNum` or run order processing.

**Edge cases and quirks**

- Velox Scripting stores the value as an untyped integer for domain purposes. `4` also occurs in other order families and can have a different meaning there.
- Line and response value `3` both use text `Changed`, but they belong to different database tables, fields and converters.
- Response value `2` is `Rejected`, while line value `2` is `Same`; the identical number is not semantically interchangeable.
- Number-to-text conversion returns `Null` for `Null` or an unsupported value rather than choosing a default.

**Side effects**

Reading `Order_Line_Deleted`, expanding its tag or comparing it has no I/O or state-changing side effect. Any persistence or processing effect comes from the caller.

**Errors**

Passing a value from another numeric domain can silently select the wrong branch before a database constraint or later business rule detects it.

**Remarks**

It performs only fixed numeric-to-text conversion.

**Related entries**

- [`Order_Line_Deleted_String`](./Order_Line_Deleted_String.md) is the paired text.
- [`GetOrderLineStatusCode`](../../Functions/Velox/GetOrderLineStatusCode.md) converts a supported number to text.
- [`GetOrderLineStatusNum`](../../Functions/Velox/GetOrderLineStatusNum.md) converts recognised text to a number.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use `Order_Line_Deleted` for the numeric key and [Order_Line_Deleted_String](Order_Line_Deleted_String.md) for the text value. Match the field to `Order_Line_Status.Num`.

<small>Created 2026-07-15</small>
