---
title: ASN_Updated_String
description: Provides the exact canonical Updated token paired with Velox ASN status number 2.
sidebar_position: 8
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, asn, status, updated, string]
---

```Delphi
ASN_Updated_String = Updated
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  StatusCode: String;
begin
  // ASN_Updated_String provides the exact canonical Updated token paired with Velox ASN status number 2.
  StatusCode := ASN_Updated_String;
  Value := StatusCode;
end;
```

### Usage

`ASN_Updated_String` provides the exact canonical Updated token paired with Velox ASN status number 2.

### Additional Technical Info

`ASN_Updated_String` is the string literal `'Updated'`, paired with numeric [`ASN_Updated`](ASN_Updated.md) (`2`). The generated declaration omits display quotes, but the compiled value is a `String`.

Use this exact token for the ASN status vocabulary. It is neither localized display text nor an instruction that mutates an ASN.

[`GetASNStatusNum`](../../Functions/Velox/GetASNStatusNum.md) ignores ASCII letter case but performs no trim, so only an otherwise exact token maps to 2. Unknown text returns Null. [`GetASNStatusCode`](../../Functions/Velox/GetASNStatusCode.md) emits the capitalization shown here.

Other families also expose Updated. Keep the field/family explicit and use the ASN converter rather than assuming global token uniqueness.

Reading the constant is side-effect free.

### Additional AI Info

When binding the business field, check whether the destination expects a number or text. Use [ASN_Updated](ASN_Updated.md) for the numeric key and `ASN_Updated_String` for the text value.

<small>Created 2026-07-15</small>
