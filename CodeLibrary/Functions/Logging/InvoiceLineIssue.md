---
title: "InvoiceLineIssue"
description: "Queue an issue against one invoice line."
sidebar_position: 3
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - logging
  - invoice
  - invoice-line
  - issue
---

```Delphi
procedure InvoiceLineIssue(
  aInvoiceNum, aInvoiceLineNum, aIssueNum: integer;
  aDescription: string);
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Record issue 7 against line 3 of invoice 1042.
  InvoiceLineIssue(1042, 3, 7, 'Ordered quantity exceeds available quantity');
end;
```

### Usage

Use this call when a validation finding belongs to one invoice line. Pass the invoice number, line number, configured issue number and a description in that order.

### Additional Technical Info

Velox queues the issue for the Flow to save during successful finalisation. Use [InvoiceIssue](InvoiceIssue.md) for a finding that applies to the entire invoice.

### Additional AI Info

Take the invoice and line numbers from the same source row. Use the configured issue number for the validation rule. Check the saved issue after the Flow finishes when the task requires evidence of persistence.

<small>Created 2026-07-15</small>
