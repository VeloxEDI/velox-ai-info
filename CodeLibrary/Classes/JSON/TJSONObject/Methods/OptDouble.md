---
title: OptDouble
description: Converts a present non-null field with locale-sensitive StrToFloat and uses the required default only for absence or null.
sidebar_position: 19
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, object, optional, double]
---

```Delphi
function OptDouble(const aName: String;
  const aDefault: Double): Double;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Payload: TJSONObject;
begin
  // OptDouble converts a present non-null field with locale-sensitive StrToFloat and uses the required default only for absence or null.
  Payload := TJSONObject.CreateFromString('{"amount":12.5}');
  try
    Value := Payload.OptDouble('amount', 0.0);
  finally
    Payload.Free;
  end;
end;
```

### Usage

`OptDouble` converts a present non-null field with locale-sensitive StrToFloat and uses the required default only for absence or null.

### Additional Technical Info

`OptDouble` uses side-effect-free, case-insensitive first-match lookup. The required `aDefault` is returned only when the field is absent or its node is null.

Standards-compliant dot-decimal JSON can therefore fail under a decimal-comma locale. Invalid or incompatible text raises `EConvertError`; it is not replaced by the default.

Duplicate names select the first physical value, and no missing field is inserted.

**Further reading**

- [RFC 8259 section 6: Numbers](https://www.rfc-editor.org/rfc/rfc8259#section-6)

### Additional AI Info

Resolve `OptDouble` on `TJSONObject` before selecting the arguments and return type. [Json](../../../../Variables/Helpers/Json.md) supplies a `TJSONObject` in its documented event context.

<small>Created 2026-07-20</small>
