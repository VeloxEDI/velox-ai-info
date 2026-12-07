---
title: AsObject
description: Returns the same value as a borrowed TJSONObject after a checked runtime cast.
sidebar_position: 12
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, json, object, cast, ownership]
---

```Delphi
property AsObject: TJSONObject read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Generic: TJSONValue;
  Document: TJSONObject;
begin
  // AsObject returns the same value as a borrowed TJSONObject after a checked runtime cast.
  Document := TJSONObject.Create;
  try
    Generic := Document;
    Generic.AsObject.AddString('status', 'ready');
    Value := Document.AsString;
  finally
    Document.Free;
  end;
end;
```

### Usage

`AsObject` returns the same value as a borrowed TJSONObject after a checked runtime cast.

### Additional Technical Info

`AsObject` performs the checked Velox cast `self as TJSONObject`. It returns the receiver itself when the actual object is a `TJSONObject` or native subclass. It does not parse, clone, allocate or transfer ownership.

The result is an alias with the same lifetime. A script-created root is still freed exactly once by the script. A nested object returned from a parent remains borrowed; deletion, replacement or parent destruction invalidates every alias to it.

Arrays, Strings, numbers, Booleans and null nodes raise `EInvalidCast`. Check [`ValueType`](ValueType.md) before access when input shape is not guaranteed.

Use [`AsText`](AsText.md) when either structured kind is acceptable, or [`AsArray`](AsArray.md) for an array-only view.

### Additional AI Info

Read `TJSONValue.AsObject` from the current object. If a script needs to change it, trace the operation that produces the value. Use [TJSONObject](../../TJSONObject.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
