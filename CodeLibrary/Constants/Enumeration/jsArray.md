---
title: jsArray
description: Identifies a Deltics TJSONArray containing an owned, ordered sequence of JSON child values.
sidebar_position: 155
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, json, array, collection, ownership]
---

```Delphi
jsArray = 3
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TJSONValue;
begin
  // JsArray identifies a Velox TJSONArray containing an owned, ordered sequence of JSON child values.
  SampleValue := TJSONArray.Create;
  try
    // Inspect the type of the new JSON container.
    if SampleValue.ValueType = jsArray then
      Value := SampleValue.AsArray.Count
    else
      Value := 0;
  finally
    SampleValue.Free;
  end;
end;
```

### Usage

`jsArray` identifies a Velox TJSONArray containing an owned, ordered sequence of JSON child values.

### Additional Technical Info

`jsArray` is ordinal 3 of [`TJSONValueType`](../../Types/Enumerations/TJSONValueType.md). The base constructor assigns it when the concrete object is `TJSONArray`. Check it before using [`TJSONValue.AsArray`](../../Classes/JSON/TJSONValue/Properties/AsArray.md), which performs a checked class cast and raises for another kind.

A `TJSONArray` stores children in an owning `TObjectList`: order and duplicates are preserved, and deleting, clearing or destroying the array frees the removed/contained child objects. Do not retain a child reference after its owner removes or destroys it. `Clone`/`CopyFrom` clone children rather than sharing them.

Arrays derive from `TJSONText` and always report `IsNull = False`, including an empty array. Setting their inherited null flag does not change that getter or their `ValueType`; use an actual [`jsNull`](jsNull.md) child to represent JSON null. Empty and null are therefore distinct: empty `AsString` is `[]`.

Compact `AsString` serializes children in order. String children are escaped/quoted, null children become `null`, and nested arrays/objects use their own serialization. This means array output inherits the numeric locale, string escaping and object serialization limitations documented on [`jsNumber`](jsNumber.md), [`jsString`](jsString.md) and [`jsObject`](jsObject.md). Do not treat output as standards-safe until those constraints are acceptable or independently validated.

**Related Code Library entries**

- [`jsObject`](jsObject.md) - named JSON container.
- [`jsNull`](jsNull.md) - concrete null child.
- [`TJSONArray`](../../Classes/JSON/TJSONArray.md) - array class reference.

**Further reading**

- [RFC 8259 arrays](https://www.rfc-editor.org/rfc/rfc8259#section-5).

### Additional AI Info

Choose `jsArray` by the meaning of its [TJSONValueType](../../Types/Enumerations/TJSONValueType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TJSONValue.ValueType](../../Classes/JSON/TJSONValue/Properties/ValueType.md).

<small>Created 2026-07-15</small>
