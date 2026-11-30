---
title: MYOB Exo database knowledge
description: Schema-family detection and initial reference for MYOB Exo databases.
classification: public
status: review-required
owner: Cam Hart
knowledge_format: 1
profile_id: myob-exo
provider: mssql
required_columns: dbo.DR_ACCS.ACCNO,dbo.STOCK_ITEMS.STOCKCODE,dbo.SALESORD_HDR.SEQNO,dbo.SALESORD_HDR.ACCNO
---

# MYOB Exo

## Scope and detection

This initial profile identifies the MYOB Exo SQL Server schema family using debtor,
stock and sales order identifiers. It does not determine the installed Exo version.
The referenced MYOB schema material covers historical versions; verify the live
schema and the customer's installed version before relying on further details.

## Core entities

- `DR_ACCS` holds debtor accounts, identified by `ACCNO`.
- `STOCK_ITEMS` holds stock items, identified by `STOCKCODE`.
- `SALESORD_HDR` holds sales order headers, identified by `SEQNO`.
- A sales order's `SALESORD_HDR.ACCNO` refers to the debtor's `DR_ACCS.ACCNO`.

These identifiers and the account relationship are documented by MYOB in its
[entity catalogue](https://help.myob.com.au/exo/schemas/exo2018/Debtors/entl.html)
and [sales order API reference](https://developer.myob.com/api/exo/endpoints/salesorder/).

## Customer knowledge needed

Document local extra fields, company rules, order-release criteria and integration
ownership in the DB Con's local Markdown. Do not infer their meaning from names.
Confirm status meanings, currency, tax treatment and date conventions from the
applicable application documentation and customer configuration before calculating
business measures. This initial profile does not define those rules or prescribe
direct database writes.
