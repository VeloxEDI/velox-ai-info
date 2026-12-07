---
title: Order_Response_Rejected_String
description: Provides the exact Rejected text paired with order-response outcome value 2 and recognised by its Velox converter.
sidebar_position: 411
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - order
  - order-response-status
  - string-constant
---

```Delphi
Order_Response_Rejected_String = 'Rejected'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetOrderResponseStatusNum(Order_Response_Rejected_String); // 2
end;
```

### Usage

`Order_Response_Rejected_String` provides the exact Rejected text paired with order-response outcome value 2 and recognised by its Velox converter.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Exact literal | `Rejected` |
| Numeric partner | `2` |
| Database representation | `Order_Response_Status.Description` |
| Numeric field | `Order_Hdr.ResponseStatusNum` |

### Additional Technical Info

`Order_Response_Rejected_String` is the canonical text `Rejected` paired with order-response outcome value [`Order_Response_Rejected`](./Order_Response_Rejected.md) = 2. It is a fixed conversion token, not an instruction to change order data.

[`GetOrderResponseStatusCode`](../../Functions/Velox/GetOrderResponseStatusCode.md) returns this exact casing for value `2`.

The fresh-build `Order_Response_Status` row `2` stores `Rejected` in `Description`.

**Behaviour**

Use `Order_Response_Rejected_String` for canonical order-response outcome output or as input to the matching reverse converter. Different letter casing is recognised; leading or trailing whitespace produces `Null`.

The String name is not registered in the Velox tag map. Use numeric [`Order_Response_Rejected`](./Order_Response_Rejected.md) in an `<!...!>` configuration tag.

**Edge cases and quirks**

- `Rejected` can appear in another order status family. The correct converter and target field determine its domain.
- Line and response `Changed` share number `3` and text `Changed`, but remain distinct identifiers and database domains.
- Response number `2` means `Rejected`; line number `2` means `Same`. Do not infer meaning from the number alone.
- Direct string comparison may not reproduce the converter's case handling; use the converter when normalising external input.

**Side effects**

Reading or comparing `Order_Response_Rejected_String` has no I/O or state-changing effect. Conversion does not query or update the database.

**Errors**

The converter returns `Null` for unknown or whitespace-padded text instead of raising a domain-specific exception.

**Remarks**

Use the exact constant casing when emitting canonical text.

**Related entries**

- [`Order_Response_Rejected`](./Order_Response_Rejected.md) is the paired number.
- [`GetOrderResponseStatusNum`](../../Functions/Velox/GetOrderResponseStatusNum.md) performs text-to-number conversion.
- [`GetOrderResponseStatusCode`](../../Functions/Velox/GetOrderResponseStatusCode.md) performs number-to-text conversion.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [Order_Response_Rejected](Order_Response_Rejected.md) for the numeric key and `Order_Response_Rejected_String` for the text value. Match the field to `Order_Response_Status.Description`.

<small>Created 2026-07-15</small>
