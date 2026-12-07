---
title: Type_SupplierASN_String
description: Provides the exact canonical SupplierASN token paired with Velox ASN type number 2.
sidebar_position: 538
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, asn, type, supplier, string]
---

```Delphi
Type_SupplierASN_String = SupplierASN
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  TypeCode: String;
begin
  // Type_SupplierASN_String provides the exact canonical SupplierASN token paired with Velox ASN type number 2.
  TypeCode := Type_SupplierASN_String;
  Value := TypeCode;
end;
```

### Usage

`Type_SupplierASN_String` provides the exact canonical SupplierASN token paired with Velox ASN type number 2.

### Additional Technical Info

`Type_SupplierASN_String` is the string literal `'SupplierASN'`, paired with numeric [`Type_SupplierASN`](Type_SupplierASN.md) (`2`). The generated declaration omits display quotes, but the compiled value is a `String`.

Use this constant for the canonical ASN type token. There is no separate string alias for deprecated `ASN_Type_SupplierASN`.

[`GetASNTypeNum`](../../Functions/Velox/GetASNTypeNum.md) compares case-insensitively but without trimming, while [`GetASNTypeCode`](../../Functions/Velox/GetASNTypeCode.md) emits this exact capitalization. Unknown inputs return Null.

The token is a fixed product code, not localized display text or independent evidence of message direction. Reading it causes no I/O or mutation.

### Additional AI Info

When binding the transaction type, check whether the destination expects a number or text. Use [Type_SupplierASN](Type_SupplierASN.md) for the numeric key and `Type_SupplierASN_String` for the text value.

<small>Created 2026-07-15</small>
