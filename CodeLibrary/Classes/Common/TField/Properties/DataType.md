---
title: DataType
description: "DataType identifies the field's Velox TFieldType category for selecting safe value, conversion and serialisation logic."
sidebar_position: 11
classification: public
status: review-required
owner: Cam Hart
last_updated_by: Kevin Tobias
last_updated: "2026-10-20T23:50:34Z"
keywords: [velox, scripting, hidden-ancestor, tfield, datatype, tfieldtype, schema]
---

```Delphi
property DataType: TFieldType read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Kind: TFieldType;
  Data: TvxClientDataSet;
  Name: string;
begin
  // DataType identifies the field's Velox TFieldType category for selecting safe value, conversion and serialisation logic.
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Kind := Data.FieldByName(Name).DataType;
  Value := (Kind = ftString) or (Kind = ftWideString) or
            (Kind = ftMemo) or (Kind = ftWideMemo);
end;
```

### Usage

`DataType` identifies the field's Velox TFieldType category for selecting safe value, conversion and serialisation logic.

- Branch on explicit comparisons of supported types and include an error/default branch for future or provider-specific values.
- Combine this property with [`Size`](Size.md), [`DataSize`](DataSize.md), [`Required`](Required.md) and external schema knowledge where needed.
- Do not persist raw ordinal integers across Velox versions; use the named enumeration values in scripts.

### Additional Technical Info

`DataType` is the read-only `TFieldType` assigned by the concrete field class and dataset field metadata.

#### Example compatibility

This does not establish that enumeration-set membership is unsupported. No actual Velox compilation was performed for this example update.

The runtime helper returns the native `TField.DataType` without transformation. Constructors and field-definition binding set it internally; scripts cannot assign it through this property.

The value is the primary discriminator for which typed `As...` conversions and serialization rules are safe, but it does not contain string encoding, numeric precision/scale, nullability, display format or database-provider type details. A concrete class may support extra conversions beyond its nominal type, and the Velox `TvxField` overlay groups several types for convenience without changing this native value.

### Additional AI Info

Read `TField.DataType` from the current object. If a script needs to change it, trace the operation that produces the value. Use [TFieldType](../../../../Types/Enumerations/TFieldType.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
