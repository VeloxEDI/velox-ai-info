---
title: Invoice_Invoiced_String
description: Provides the exact Invoiced text paired with invoice lifecycle-status value 1 and recognised by Velox invoice-status conversion.
sidebar_position: 377
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - invoice
  - lifecycle-status
  - string-constant
---

```Delphi
Invoice_Invoiced_String = 'Invoiced'
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := GetInvoiceStatusNum(Invoice_Invoiced_String); // 1
end;
```

### Usage

`Invoice_Invoiced_String` provides the exact Invoiced text paired with invoice lifecycle-status value 1 and recognised by Velox invoice-status conversion.

**Value**

| Property | Value |
|---|---|
| Script type | `String` |
| Exact literal | `Invoiced` |
| Numeric partner | `1` through [`Invoice_Invoiced`](./Invoice_Invoiced.md) |
| Database representation | `Invoice_Status.Description` for row `1` |

### Additional Technical Info

`Invoice_Invoiced_String` is the canonical text `Invoiced` paired with invoice lifecycle-status value [`Invoice_Invoiced`](./Invoice_Invoiced.md) = 1. Use it when a script needs the Velox name for this lifecycle state or an input to invoice-status conversion.

The string names a lifecycle state. It does not change an invoice, validate a record or send an event.

[`GetInvoiceStatusCode`](../../Functions/Velox/GetInvoiceStatusCode.md) returns this exact casing for numeric value `1`.

The fresh-build `Invoice_Status` table stores `Invoiced` in its `Description` column.

**Behaviour**

Pass `Invoice_Invoiced_String` to `GetInvoiceStatusNum` when converting the canonical name. An external value such as `INVOICED` is also recognised by that converter, but the constant itself retains the exact `Invoiced` spelling and casing.

Unlike the numeric `Invoice_Invoiced` name, `Invoice_Invoiced_String` is not registered in the Velox constant tag map. Use the numeric name in `<!...!>` configuration tags; do not expect `<!Invoice_Invoiced_String!>` to expand.

**Edge cases and quirks**

- `GetInvoiceStatusNum` ignores letter case but does not trim whitespace. `' Invoiced'` and `Invoiced ` therefore return `Null`.
- A direct script string comparison is not a substitute for the converter unless the calling context defines the required case behaviour.
- `Invoice_Hdr.StatusNum` stores the numeric lifecycle key. The separate `Invoice_Hdr.Status` column uses the general issue/presentation status domain and does not store this text.
- The same word may appear as presentation text elsewhere; use this constant only for the invoice lifecycle-status family.

**Errors**

The converter returns `Null` for unknown or whitespace-padded text rather than raising an invoice-specific exception.

**Remarks**

Use the exact constant when constructing canonical output even though the reverse converter accepts different letter casing.

**Related entries**

- [`Invoice_Invoiced`](./Invoice_Invoiced.md) is the paired numeric lifecycle value.
- [`GetInvoiceStatusNum`](../../Functions/Velox/GetInvoiceStatusNum.md) performs case-insensitive text-to-number conversion.
- [`GetInvoiceStatusCode`](../../Functions/Velox/GetInvoiceStatusCode.md) returns the canonical text for a supported number.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [Invoice_Invoiced](Invoice_Invoiced.md) for the numeric key and `Invoice_Invoiced_String` for the text value. Match the field to `Invoice_Status.Description` for row `1`.

<small>Created 2026-07-15</small>
