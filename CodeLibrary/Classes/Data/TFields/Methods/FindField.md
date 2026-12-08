---
title: FindField
description: Looks up an optional dataset field by case-insensitive exact name and returns nil when no field is present.
sidebar_position: 2
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, data, fields, findfield, optional, nil]
---

```Delphi
function FindField(const FieldName: string): TField
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  OptionalReference: TField;
begin
  // FindField looks up an optional dataset field by case-insensitive exact name and returns nil when no field is present.
  OptionalReference := Dataview.Query.Fields.FindField('CustomerReference');
  if OptionalReference = nil then
    Value := Null
  else
    Value := OptionalReference.AsVariant;
end;
```

### Usage

`FindField` looks up an optional dataset field by case-insensitive exact name and returns nil when no field is present.

**Usage notes**

Use this method only when absence is a valid, intentionally supported schema variant. Use `FieldByName` for required fields so configuration drift fails at the lookup point with the requested name in the error.

**Errors and side effects**

An ordinary missing name returns nil and does not raise. Lookup does not navigate, edit, post, apply or log. Invalid/dangling object state can still fail, and later access through a found field remains subject to dataset state, conversion and validation errors.

### Additional Technical Info

`FindField` looks for a field in this collection and returns its `TField` object. When the name is absent, it returns nil instead of raising the field-not-found exception used by `FieldByName`.

**Signature**

The return value is either nil or a borrowed dataset-owned object representing the mutable current record.

The dictionary contains the fields represented by this collection.

**Result handling**

Always test the result before dereferencing it. A nil result means only that the named field is not in this collection at that moment; it does not mean the dataset contains a null value. For a found field, test `IsNull` or read `AsVariant` to determine record-level null.

The returned object follows cursor navigation and belongs to the schema. A close/schema rebuild/destruction can invalidate it. Re-run lookup after lifecycle changes rather than caching references across them.

### Additional AI Info

Resolve `FindField` on `TFields` before selecting the arguments and return type. Use the example’s receiver and setup when adapting this member to a different event.

Use this method only when absence is a valid, intentionally supported schema variant. Use `FieldByName` for required fields so configuration drift fails at the lookup point with the requested name in the error.

<small>Created 2026-07-15</small>
