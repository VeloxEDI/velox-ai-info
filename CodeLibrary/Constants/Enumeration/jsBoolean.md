---
title: jsBoolean
description: Identifies a concrete Deltics TJSONBoolean whose stored value is true or false independently of its mutable null flag.
sidebar_position: 156
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, constant, json, boolean, 'true', 'false']
---

```Delphi
jsBoolean = 2
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleValue: TJSONValue;
begin
  // JsBoolean identifies a Velox TJSONBoolean whose stored value is true or false independently of its mutable null flag.
  SampleValue := TJSONBoolean.Create;
  try
    SampleValue.AsBoolean := True;
    Value := (SampleValue.ValueType = jsBoolean) and
              SampleValue.NotNull and
              SampleValue.AsBoolean;
  finally
    SampleValue.Free;
  end;
end;
```

### Usage

`jsBoolean` identifies a Velox TJSONBoolean whose stored value is true or false independently of its mutable null flag.

### Additional Technical Info

`jsBoolean` is ordinal 2 of [`TJSONValueType`](../../Types/Enumerations/TJSONValueType.md). It is assigned to concrete `TJSONBoolean` objects; their `AsString` form is lowercase `true` or `false` when not null.

Check `ValueType` when Boolean syntax matters. `TJSONValue.AsBoolean` is deliberately permissive for other scalar classes: it compares their string case-insensitively with `true`, and every other non-Boolean text becomes false without an invalid-value error. Null also becomes false. Without a kind/null check, malformed text, JSON false and null collapse to the same result.

The Deltics parser accepts `true` and `false` case-insensitively, although RFC 8259 requires those literals to be lowercase. Serialization normalizes a concrete Boolean to lowercase. A newly constructed `TJSONBoolean` is non-null false by default.

Scalar null state is separate from the enum. `Clear` sets `IsNull` but does not erase the stored Boolean. Assigning `Value`/`AsBoolean` clears null state, and manually setting `IsNull := False` can reveal the old stored value. Use both `ValueType` and `IsNull`/`NotNull` when input provenance matters.

**Related Code Library entries**

- [`jsNull`](jsNull.md) - concrete JSON null.
- [`jsString`](jsString.md) - text that permissive `AsBoolean` can convert.
- [`TJSONValue.AsBoolean`](../../Classes/JSON/TJSONValue/Properties/AsBoolean.md) - conversion accessor.

**Further reading**

- [RFC 8259 literal names](https://www.rfc-editor.org/rfc/rfc8259#section-3).

### Additional AI Info

Choose `jsBoolean` by the meaning of its [TJSONValueType](../../Types/Enumerations/TJSONValueType.md) member. Keep the name in generated scripts so a reviewer can check the selected option. Look up the parameter or property type in [TJSONValue.ValueType](../../Classes/JSON/TJSONValue/Properties/ValueType.md).

<small>Created 2026-07-15</small>
