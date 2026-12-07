---
title: AsVariant
description: Reads or writes the concrete field as a Variant, preserving explicit database Null where supported and converting other dynamic values through descendant rules.
sidebar_position: 7
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, variant, 'null', conversion]
---

```Delphi
property AsVariant: Variant read write;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  SampleSource: TvxClientDataSet;
  Target: TvxClientDataSet;
begin
  // Reads or writes the concrete field as a Variant, preserving explicit database Null where supported and converting other dynamic values through descendant rules.
  SampleSource := DATA1;
  // Prepare a working dataset with Reference as a field.
  if not SampleSource.Active then Exit;
  Target := DATA2;
  // Prepare a working dataset with Reference as a field.
  if not Target.Active then Exit;
  Target.FieldByName('Reference').AsVariant :=
    SampleSource.FieldByName('Reference').AsVariant;
end;
```

### Usage

`AsVariant` reads or writes the field as a Variant, preserving explicit database Null where supported and converting other dynamic values through field rules.

- Use [`VarIsNull`](../../../../Functions/Variant/VarIsNull.md) to test database null; do not compare a Variant directly with `Null`.
- Prefer typed `As...` properties when the target type is known and null is handled separately.
- Treat `Unassigned`, `Null`, empty string and numeric zero as four different states unless the mapping contract deliberately combines them.

### Additional Technical Info

`AsVariant` provides the generic dynamically typed field value. [`Value`](Value.md) is an alias of the same getter/setter on `TField`.

Base `TField.GetAsVariant` raises; concrete descendants return a Variant appropriate to their data type and normally return `Null` for a null database value. On assignment, base `SetAsVariant` treats `VarIsNull(Value)` specially and calls [`Clear`](../Methods/Clear.md). `Unassigned`/Empty is not the same test as `Null` and may be rejected or converted by the descendant.

The write requires a client-dataset write state and can trigger `OnValidate`, DSBase constraints and field-change events. Blob or interface-valued descendants may use specialised Variant representations.

### Additional AI Info

Bind `AsVariant` to the `TField` instance used by the surrounding operation. Use [Variant](../../../../Types/DataTypes/Variant.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
