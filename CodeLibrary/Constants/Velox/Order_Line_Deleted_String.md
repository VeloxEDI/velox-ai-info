---
title: Order_Line_Deleted_String
description: Provides the exact Deleted text paired with order-line comparison state value 4 and recognised by its Velox converter.
sidebar_position: 397
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - order
  - order-line-status
  - string-constant
---

```Delphi
Order_Line_Deleted_String = 'Deleted'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetOrderLineStatusNum(Order_Line_Deleted_String); // 4
end;
```

### Usage

`Order_Line_Deleted_String` provides the exact Deleted text paired with order-line comparison state value 4 and recognised by its Velox converter.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Exact literal | `Deleted` |
| Numeric partner | `4` |
| Database representation | `Order_Line_Status.Description` |
| Numeric field | `Order_Line.StatusNum` |

### Additional Technical Info

`Order_Line_Deleted_String` is the canonical text `Deleted` paired with order-line comparison state value [`Order_Line_Deleted`](./Order_Line_Deleted.md) = 4. It is a fixed conversion token, not an instruction to change order data.

[`GetOrderLineStatusCode`](../../Functions/Velox/GetOrderLineStatusCode.md) returns this exact casing for value `4`.

The fresh-build `Order_Line_Status` row `4` stores `Deleted` in `Description`.

**Behaviour**

Use `Order_Line_Deleted_String` for canonical order-line comparison state output or as input to the matching reverse converter. Different letter casing is recognised; leading or trailing whitespace produces `Null`.

The String name is not registered in the Velox tag map. Use numeric [`Order_Line_Deleted`](./Order_Line_Deleted.md) in an `<!...!>` configuration tag.

**Edge cases and quirks**

- `Deleted` can appear in another order status family. The correct converter and target field determine its domain.
- Line and response `Changed` share number `3` and text `Changed`, but remain distinct identifiers and database domains.
- Response number `2` means `Rejected`; line number `2` means `Same`. Do not infer meaning from the number alone.
- Direct string comparison may not reproduce the converter's case handling; use the converter when normalising external input.

**Side effects**

Reading or comparing `Order_Line_Deleted_String` has no I/O or state-changing effect. Conversion does not query or update the database.

**Errors**

The converter returns `Null` for unknown or whitespace-padded text instead of raising a domain-specific exception.

**Remarks**

Use the exact constant casing when emitting canonical text.

**Related entries**

- [`Order_Line_Deleted`](./Order_Line_Deleted.md) is the paired number.
- [`GetOrderLineStatusNum`](../../Functions/Velox/GetOrderLineStatusNum.md) performs text-to-number conversion.
- [`GetOrderLineStatusCode`](../../Functions/Velox/GetOrderLineStatusCode.md) performs number-to-text conversion.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [Order_Line_Deleted](Order_Line_Deleted.md) for the numeric key and `Order_Line_Deleted_String` for the text value. Match the field to `Order_Line_Status.Description`.

<small>Created 2026-07-15</small>
