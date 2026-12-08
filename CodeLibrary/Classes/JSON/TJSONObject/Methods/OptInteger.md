---
title: OptInteger
description: Reads a present Boolean ordinal or signed 32-bit integer and uses the required default only for a missing or null field.
sidebar_position: 20
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, object, optional, integer]
---

```Delphi
function OptInteger(const aName: String;
  const aDefault: Integer): Integer;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Payload: TJSONObject;
begin
  // Reads a present Boolean ordinal or signed 32-bit integer and uses the required default only for a missing or null field.
  Payload := TJSONObject.CreateFromString('{"quantity":2}');
  try
    Value := Payload.OptInteger('quantity', 0);
  finally
    Payload.Free;
  end;
end;
```

### Usage

`OptInteger` reads a present Boolean ordinal or signed 32-bit integer and uses the required default only for a missing or null field.

### Additional Technical Info

`OptInteger` finds the first field whose name matches case-insensitively. It returns the required default when no field exists or the node is null; lookup does not create a missing value.

A Boolean converts to `1` or `0`. A number or String is converted with [`StrToInt`](../../../../Functions/Conversion/StrToInt.md), so the result is signed 32-bit. A larger `TJSONInteger.Value`, fractional number, malformed numeric String or structured node raises instead of returning `aDefault`.

The method is conversion-based rather than type-strict. A numeric String can succeed, and a present non-null zero is returned normally. Duplicate names select the first physical occurrence.

Use a `TJSONValue.AsInt64`/`TJSONInteger.Value` path when the source can exceed 32-bit range; this method cannot return Int64.

### Additional AI Info

Look up the property on the current object. Choose a Integer fallback for missing or null input. If the output must distinguish absence from a real value equal to the fallback, check presence and null state separately.

<small>Created 2026-07-20</small>
