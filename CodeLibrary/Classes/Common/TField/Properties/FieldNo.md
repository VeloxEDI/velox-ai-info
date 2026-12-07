---
title: FieldNo
description: "FieldNo returns the provider/backend field ordinal after object-field offset adjustment."
sidebar_position: 17
classification: public
status: review-required
owner: Cam Hart
keywords: [velox, scripting, hidden-ancestor, tfield, fieldno, ordinal, provider]
---

```Delphi
property FieldNo: Integer read;
```

### Example

```Delphi
procedure ScriptEvent(var Value: variant);
var
  Data: TvxClientDataSet;
  Name: string;
begin
  Data := DATA1;
  // Use a working dataset with the fields referenced below.
  if not Data.Active then Exit;
  Name := 'Order';
  Value := Data.FieldByName(Name).FieldNo;
end;
```

### Usage

`FieldNo` returns the provider/backend field ordinal after object-field offset adjustment; it is not the zero-based Fields collection index.

- Use `FieldName` for business mappings; treat this number as schema metadata for diagnostics.
- Never assume it is zero-based, contiguous or stable across query/schema/provider changes.
- Do not use it to index `Fields`; use `Index` or `Fields[...]` for collection position.

### Additional Technical Info

`FieldNo` identifies the field position used by the dataset/provider's low-level record APIs. It is distinct from [`Index`](Index.md).

For ordinary top-level, blob or non-data fields it returns that value. For a child data field it applies the field's own positive object offset, or walks parent object fields until it finds a positive offset and adds `Parent.Offset * (Parent.Size + 1)`.

Client-dataset code passes this number to DSBase operations such as `GetField`, `PutField` and `VerifyField`; positive values are normally native stored-field ordinals. Reordering the public field collection with `Index` does not necessarily change `FieldNo`.

### Additional AI Info

Read `TField.FieldNo` from the current object. If a script needs to change it, trace the operation that produces the value. Use [Integer](../../../../Types/DataTypes/Integer.md) for the value type when composing the next expression.

<small>Created 2026-07-15</small>
