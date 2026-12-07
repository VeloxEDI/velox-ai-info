---
title: AsDouble
description: Performs strict locale-sensitive floating conversion and writes formatted Double text through the concrete value class.
sidebar_position: 4
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, double, floating-point, locale]
---

```Delphi
property AsDouble: Double read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Text: TJSONString;
  Item: TJSONValue;
begin
  // AsDouble performs strict locale-sensitive floating conversion and writes formatted Double text through the value class.
  Text := TJSONString.Create;
  try
    Item := Text;
    Item.AsString := '12.5';
    Value := Item.AsDouble;
  finally
    Text.Free;
  end;
end;
```

### Usage

`AsDouble` performs strict locale-sensitive floating conversion and writes formatted Double text through the value class.

### Additional Technical Info

The reader returns `0.0` for a null value. Otherwise it passes [`AsString`](AsString.md) to the no-format-settings `StrToFloat` overload and returns the result narrowed to `Double`. Invalid Boolean, structured or numeric text raises `EConvertError`; leading/trailing blanks are accepted in Velox.

The selected overload uses the process/thread global decimal separator. JSON requires a period, but this property neither enforces JSON number grammar nor supplies invariant settings. A period-form input can fail in a comma-decimal environment, while comma text can be accepted even though it is not a JSON number.

Writing calls the no-format-settings `FloatToStr`, then routes that locale-sensitive text through the concrete virtual String setter. On a `TJSONDouble` it parses back under the same current settings; on `TJSONString` it stores the locale form as text. A Boolean or integer can reject/range-fail, and a container interprets the text as a replacement document. Formatting can also lose binary64 detail under the Deltics/formatting path and can emit non-JSON representations for non-finite values.

Use [`AsFloat0`](AsFloat0.md) only when conversion failure must deliberately collapse to zero. Use [`AsFloat`](AsFloat.md) as the exact Velox alias of this property. Neither alias distinguishes null from numeric zero without `IsNull`.

**Further reading**

- [RFC 8259 section 6: Numbers](https://www.rfc-editor.org/rfc/rfc8259#section-6)

### Additional AI Info

Bind `AsDouble` to the `TJSONValue` instance used by the surrounding operation. Use [Double](../../../../Types/DataTypes/Double.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
