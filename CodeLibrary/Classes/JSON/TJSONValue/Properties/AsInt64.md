---
title: AsInt64
description: Converts Boolean, String or numeric JSON values to signed 64-bit integers and writes decimal text.
sidebar_position: 9
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, int64, integer, conversion]
---

```Delphi
property AsInt64: Int64 read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Text: TJSONString;
  Item: TJSONValue;
begin
  // AsInt64 converts Boolean, String or numeric JSON values to signed 64-bit integers and writes decimal text.
  Text := TJSONString.Create;
  try
    Item := Text;
    Item.AsString := '9223372036854775807';
    Value := Item.AsInt64;
  finally
    Text.Free;
  end;
end;
```

### Usage

`AsInt64` converts Boolean, String or numeric JSON values to signed 64-bit integers and writes decimal text.

### Additional Technical Info

The reader returns `0` when [`IsNull`](IsNull.md) is true. A non-null Boolean maps to `1` or `0`. A String or `jsNumber` passes its raw virtual text to `StrToInt64`; malformed text and signed 64-bit overflow raise `EConvertError`. Arrays, objects and other value kinds raise Deltics `EJSONError` before conversion.

This is not a strict JSON-number parser. A Double with a decimal/exponent form generally fails even when mathematically integral; a formatted whole value can succeed. Use the actual value contract rather than relying only on `ValueType = jsNumber`.

Writing converts the signed value with [`IntToStr`](../../../../Functions/Conversion/IntToStr.md) and passes that decimal text directly to the concrete virtual setter. `TJSONInteger` can store the full range natively; `TJSONDouble` parses it as binary64 and can lose exactness outside 53-bit integer precision; `TJSONString` stores the characters. Boolean and incompatible container targets can raise or enter their documented replacement paths.

Null and integer zero both read as `0`; check `IsNull` when they differ. Conversion is synchronous and constant-space. The integer routines are locale-independent for decimal output.

### Additional AI Info

Bind `AsInt64` to the `TJSONValue` instance used by the surrounding operation. Use [Int64](../../../../Types/DataTypes/Int64.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
