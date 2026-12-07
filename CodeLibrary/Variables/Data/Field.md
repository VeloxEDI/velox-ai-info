---
title: "Field"
description: "Exposes the active destination field in a field-map script through the Velox field helper surface."
sidebar_position: 105
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - data
  - field
  - map-context
---

```Delphi
Field: TvxField
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
begin
  // Read the current Map field when the event provides one.
  Value := Null;
  if Field <> nil then
  begin
    if Field.NotNull then
      Value := Field.Value;
  end;
end;
```

### Usage

Exposes the active destination field in a field-map script through the Velox field helper surface.

**Behaviour and side effects**

- `Value`/`AsVariant` preserves database null as a Variant. Test `IsNull` or `Null` before conversions when null is meaningful.
- Typed properties such as `AsString`, `AsInteger`, `AsFloat` and `AsDateTime` convert according to the field class and can raise for incompatible values.
- Assigning a value modifies the current destination record, can mark the dataset modified and can invoke field conversion/validation. It does not post or commit the record by itself.
- `Clear` sets the field null. Velox `ForceNull` does not clear it: it only sets `Required := True`, which its custom daDBExpress writer interprets with an already-null value as an explicit SQL-null instruction. Standard dataset required-field validation can instead reject that null on Post.
- Velox helpers such as `SetIfNull`, `SetIfEmpty`, `SetIfZero`, `AsStringTrim`, `AsSQL` and type tests have their own exact contracts. Follow their member pages rather than assuming ordinary Velox semantics.

Velox owns the current field. Do not free it in the script.

### Additional Technical Info

`Field` is the live destination field owned by the active `TvxFieldMap`. Reading or assigning it acts on the current destination record being mapped.

The reference normally points to a concrete `TField` descendant such as a string, numeric or date field. Its `DataType`, null state and current dataset edit state determine which conversions and assignments are valid.

**Binding and resolution**

Velox declares `Field` for every scripter so shared source can compile, but binds it only when the current `MapItem` is a `TvxFieldMap` within a custom map. During binding, `TvxFieldMap.Field` lazily asks the active destination `ViewMap.View` for the configured SQL field name. A missing or unsynchronised destination field can therefore fail before or while the script executes.

In a view-level map event, ordinary script item or other context, `Field` is nil/unbound. Guard it before dereferencing in reusable scriptlets. Use the event's `Value` parameter when the event contract specifically supplies one; `Field.Value` is direct access to the destination buffer and is not always interchangeable with that parameter.

The product does not require the runtime field to have been constructed as an actual `TvxField`.

**Related entries**

- [`Dataview`](Dataview.md) exposes the owning live view.
- [`TvxField`](../../Classes/Data/TvxField.md) documents Velox helper members.
- [`Datasets`](../../ScriptingGuide/Datasets.md) covers field null, cursor and edit rules.
- [`AfterMap (Field)`](../../ScriptingGuide/Events/AfterMap_Field.md) explains the field-level value write-back sequence.

### Additional AI Info

Read the source or destination field supplied to this particular Map event. If the task refers to a different column, identify its dataset and resolve that named field there before selecting an accessor.

<small>Created 2026-07-15</small>
