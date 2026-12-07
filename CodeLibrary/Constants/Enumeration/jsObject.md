---
title: jsObject
description: Identifies an owned Deltics JSONObject whose name lookup and compact serialization have Velox-specific side effects and defects.
sidebar_position: 159
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, json, object, property, serialization]
---

```Delphi
jsObject = 4
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TJSONValue;
begin
  // JsObject identifies an owned Velox JSONObject whose name lookup and compact serialisation have Velox-specific side effects and defects.
  SampleValue := TJSONObject.Create;
  try
    // Inspect the type of the new JSON container.
    Value := (SampleValue.ValueType = jsObject) and
              SampleValue.AsObject.Contains('customer');
  finally
    SampleValue.Free;
  end;
end;
```

### Usage

`jsObject` identifies an owned Velox JSONObject whose name lookup and compact serialisation have Velox-specific side effects and defects.

### Additional Technical Info

`jsObject` is ordinal 4 of [`TJSONValueType`](../../Types/Enumerations/TJSONValueType.md). The base constructor assigns it to `TJSONObject`. Check it before [`TJSONValue.AsObject`](../../Classes/JSON/TJSONValue/Properties/AsObject.md), which is a checked class cast.

Objects own their child values; delete, clear and destruction free them. Lookup is case-insensitive and returns the first matching name, while `Add` permits duplicate names. This differs from systems that require case-sensitive or unique member names. Preserve insertion order only when the downstream contract permits it; JSON consumers can handle duplicates differently.

Reading `Values[Name]` is mutating: a missing name causes the object to add and return a named `TJSONNull`. Use `Contains` before indexed lookup when a read must not create data. Arrays and objects always report non-null, including empty containers.

#### Serialization defects

The compiled compact `AsString` implementation returns only `}` for an empty object: it removes the opening brace as if it were a trailing comma. For nonempty objects it wraps property names in quotes but does not JSON-escape quotes, backslashes or control characters in those names. Duplicate members are all emitted. Child values also inherit numeric locale and string-escape limitations.

Do not use this serializer for an empty object or arbitrary external property names without validating/correcting the output. A standards-compliant serializer is safer for public interchange.

**Related Code Library entries**

- [`jsArray`](jsArray.md) - ordered container.
- [`jsNull`](jsNull.md) - value inserted by missing-name lookup.
- [`TJSONObject`](../../Classes/JSON/TJSONObject.md) - object class reference.

**Further reading**

- [RFC 8259 objects](https://www.rfc-editor.org/rfc/rfc8259#section-4).
- [RFC 8259 string escaping](https://www.rfc-editor.org/rfc/rfc8259#section-7).

### Additional AI Info

Choose `jsObject` by the meaning of its [TJSONValueType](../../Types/Enumerations/TJSONValueType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TJSONValue.ValueType](../../Classes/JSON/TJSONValue/Properties/ValueType.md).

<small>Created 2026-07-15</small>
